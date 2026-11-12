# Testes automáticos do Carga

Criados na revisão geral da v135. Rodam no Chromium do Playwright, simulando um iPhone 13.

## Como rodar (a partir da raiz do repositório)

1. `python3 build.py && python3 tools/teste/preparar.py`
2. Sirva a cópia de teste em segundo plano: `cd tools/teste/.site && python3 -m http.server 8765`
3. Em `tools/teste/`, com `NODE_PATH=$(npm root -g)`:
   - `node gerar-dados.js` → cria `snap.json` (cadastro pela interface, 8 treinos, medidas, lembretes, 20 dias de refeições, água e cardio).
   - `node crawl.js` → o **robô**: abre as telas, clica em cada botão e em cada botão da folha que abrir, restaurando os dados entre cliques. Telas novas descobertas entram na fila. Aponta erros de JavaScript e textos como `undefined`, `NaN`, `null`. Leva ~25 min; `node crawl.js dieta` testa só uma tela.
   - `node perf.js 600` → tempo para abrir cada tela com 600 treinos (~3 anos).
   - `node overflow.js 320` → elementos que estouram a largura da tela (320 = iPhone SE antigo).
   - `node shot.js 390 saida.png inicio` → print de uma tela com os dados de `snap.json`.

O gancho `window.__T` só existe na cópia `.site/` (não vai para o app publicado).
Senha e hash: os scripts usam o hash de `LOCK` para pular o login, nunca a senha.
