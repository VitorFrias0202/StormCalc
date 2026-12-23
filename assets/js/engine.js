/* StormCalc — motor aritmético, GPL-3.0. */
function calculate(source) {
  if (source.length > 500) throw Error('Expressão muito longa');
  const s = source.replace(/\s/g, '').replace(/,/g,'.');
  let i = 0;
  function atom() {
    if (s[i] === '+' || s[i] === '-') { const sign = s[i++]; return (sign === '-' ? -1 : 1) * atom(); }
    if (s[i] === '(') { i++; const n = sum(); if (s[i++] !== ')') throw Error('Parênteses inválidos'); return n; }
    const m = s.slice(i).match(/^(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?/i);
    if (!m) throw Error('Número esperado'); i += m[0].length; return Number(m[0]);
  }
  function factor() { let n = atom(); while(s[i] === '%') { i++; n /= 100; } return n; }
  function term() { let n = factor(); while(s[i] === '*' || s[i] === '/') { const op = s[i++], b = factor(); n = op === '*' ? n*b : n/b; } return n; }
  function sum() { let n = term(); while(s[i] === '+' || s[i] === '-') { const op = s[i++], b = term(); n = op === '+' ? n+b : n-b; } return n; }
  const result = sum(); if(i !== s.length || !Number.isFinite(result)) throw Error('Expressão inválida ou divisão por zero');
  return Number(result.toPrecision(12));
}
if(typeof module !== 'undefined') module.exports = calculate;
