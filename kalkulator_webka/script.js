(function(){
  const exprEl = document.getElementById('expr');
  const outEl = document.getElementById('out');

  let current = '0';
  let previous = '';
  let operator = null;
  let waitingForNew = false;

  function updateDisplay(){
    exprEl.textContent = previous + (operator ? ' ' + operator : '');
    outEl.textContent = current;
  }

  function inputNumber(d){
    if(waitingForNew){
      current = d === '.' ? '0.' : d;
      waitingForNew = false;
    } else {
      if(d === '.' && current.includes('.')) return;
      current = (current === '0' && d !== '.') ? d : current + d;
    }
    updateDisplay();
  }

  function inputOperator(op){
    if(operator && !waitingForNew){
      compute();
    }
    previous = current;
    operator = op;
    waitingForNew = true;
    updateDisplay();
  }

  function compute(){
    if(!operator || previous === '') return;
    const a = parseFloat(previous);
    const b = parseFloat(current);
    let res = 0;
    if(isNaN(a) || isNaN(b)) return;
    switch(operator){
      case '+': res = a + b; break;
      case '-': res = a - b; break;
      case '*': res = a * b; break;
      case '/':
        res = b === 0 ? 'Error' : a / b;
        break;
    }
    current = String(res);
    operator = null;
    previous = '';
    waitingForNew = true;
    updateDisplay();
  }

  function clearAll(){
    current = '0'; previous = ''; operator = null; waitingForNew = false; updateDisplay();
  }

  function toggleSign(){
    if(current === '0' || current === 'Error') return;
    current = String(parseFloat(current) * -1);
    updateDisplay();
  }

  function percent(){
    if(current === 'Error') return;
    current = String(parseFloat(current) / 100);
    updateDisplay();
  }

  document.querySelectorAll('[data-num]').forEach(btn=>{
    btn.addEventListener('click', ()=> inputNumber(btn.getAttribute('data-num')));
  });
  document.querySelectorAll('[data-op]').forEach(btn=>{
    btn.addEventListener('click', ()=> inputOperator(btn.getAttribute('data-op')));
  });
  document.getElementById('equals').addEventListener('click', compute);
  document.getElementById('clear').addEventListener('click', clearAll);
  document.getElementById('neg').addEventListener('click', toggleSign);
  document.getElementById('percent').addEventListener('click', percent);

  window.addEventListener('keydown', (e)=>{
    if(e.key >= '0' && e.key <= '9') { inputNumber(e.key); return; }
    if(e.key === '.') { inputNumber('.'); return; }
    if(e.key === 'Enter' || e.key === '=') { e.preventDefault(); compute(); return; }
    if(e.key === 'Backspace'){
      if(current === 'Error'){ clearAll(); return; }
      current = current.length > 1 ? current.slice(0,-1) : '0';
      updateDisplay();
      return;
    }
    if(e.key === 'Escape'){ clearAll(); return; }
    if(e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/'){ inputOperator(e.key); return; }
    if(e.key === '%'){ percent(); return; }
  });

  updateDisplay();
})();
