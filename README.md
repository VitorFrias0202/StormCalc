# StormCalc
Calculadora web responsiva, sem dependências externas.

## Executar
Abra `index.html` no navegador. Para testar o motor aritmético, execute `node tests/engine.test.js` com Node.js instalado.

## Melhorias
- Interface responsiva e navegação por teclado no campo de expressão.
- Motor aritmético com precedência, parênteses, sinais e porcentagem (divide por 100), sem `eval`.
- Histórico local dos últimos 20 cálculos, reutilização e limpeza.
- Tratamento de zero, expressões inválidas e divisão por zero.

## Licença
GPL-3.0. Consulte o arquivo LICENSE. Testes do motor disponíveis; interface ainda não validada em navegador real.
