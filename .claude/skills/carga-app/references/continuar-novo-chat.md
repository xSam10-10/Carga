# Como continuar o Carga num chat novo

Última atualização: **12/11/2026, versão v135**. Tudo o que foi feito está no GitHub (`xSam10-10/Carga`, branch `main`). Nada depende do chat antigo.

## 1. Onde está cada coisa

| O quê | Onde |
|---|---|
| Código do app (página única) | `app.html` (HTML, CSS e JS) |
| Versão publicada (o celular atualiza sozinho) | https://xsam10-10.github.io/Carga/ |
| Prévia no Claude (Artifact) | https://claude.ai/artifact/VtiM8zsMVrkBCHTSnkvoJ6 |
| Memória do projeto (esta skill) | `.claude/skills/carga-app/` (SKILL.md + references/) |
| Histórico versão a versão (fonte mais atualizada) | `references/funcionalidades.md` |
| Artes dos exercícios (originais enviadas) | `tools/exr/<id>.webp` → `img/exr/<id>-m.webp` e `-f.webp` |
| Opções de cor do ícone | `tools/icone-opcoes/opcao-1..10.svg` (escolhida: 10) |
| Pacote da skill para instalar no perfil do Claude | `entregas/carga-app.skill` |

## 2. O que o app faz hoje (v135)

**Entrada e perfis**
- Tela de login (usuário e senha). Samuel e Carol usam a senha de sempre; ela está guardada só como hash, nunca em texto.
- "Novo usuário" cria um usuário local, que fica só naquele aparelho.
- O login define o perfil. Não existe "Trocar perfil"; há **Sair** em Configurações.
- O cadastro obrigatório (sexo, data de nascimento, altura, peso, dias de treino, objetivo) aparece para quem é novo.

**Abas:** Início · Musculação · Cardio · Nutrição · Água · Configurações. Todas têm o **sino** (🔔) no canto superior direito.

**Início**
- Cartão "Remédios e suplementos de hoje", com botão **Tomei** em cada horário.
- Meu dia: meta, consumido, gasto, saldo, macros, água e treinos da semana.
- Meu gasto, com os anéis estilo Apple.
- Explorar: Métricas de saúde, Conquistas, Evolução, Meus dados.

**Gasto calórico**
- O basal (mais a rotina) entra **de hora em hora** no saldo: às 9h contam 10 de 24 horas.
- O exercício registrado entra inteiro.
- A meta continua sendo a do dia inteiro.

**Musculação**
- Rotinas em pastas. Tocar no nome da rotina abre a **página da rotina**: gráfico de volume, repetições ou duração por período, e exercícios com a coluna "Última vez".
- Treino ao vivo:
  - cabeçalho fixo com Duração, Volume e Séries, um **mini boneco** com os músculos do treino e a **barra verde** de conclusão (séries marcadas ÷ total);
  - descanso com contagem regressiva e som/vibração estilo Hevy;
  - "Reps a mais" de +1 a +5;
  - **Remover série**: botão para a última; para uma série específica, tocar no número dela.
- Ao finalizar, a folha de calorias pergunta: **Manter pesos anteriores** ou **Atualizar o treino**.

**Artes hiper-realistas dos exercícios:** 52 exercícios, cada um com homem e mulher, e o músculo pintado na cor de destaque.
- O usuário manda lotes de imagens 1536×1024 (homem à esquerda, mulher à direita, músculo em verde) e eu identifico o exercício.
- Para gerar: salvar em `tools/exr/<id>.webp`, rodar `python3 tools/build_exr.py` e publicar o Artifact com `files` de `img/exr/` novos.
- O id é `'b-'+slug(nome do catálogo)`.

**Nutrição**
- Tabela TACO, marcas, receitas e planos.
- Lançamento em **gramas ou unidades** (botão g | un). Há peso médio por unidade para ~80 alimentos, e dá para definir um peso próprio.

**Lembretes e acompanhamento**
- **Lembretes** (Configurações → Lembretes, ou a engrenagem do sino):
  - água (intervalo e horário);
  - suplemento, medicamento ou outro, com nome, dose, frequência de 1 h a 12 h ou 1x/dia, horários, **dias da semana** e botão de editar (lápis).
- **Sino:** avisos não lidos com número vermelho e botões Tomei / Feito / +250 ml.
- **Acompanhamento:** adesão em 7 e 30 dias, sequência e calendário do mês (verde = tudo tomado, amarelo = parte, vermelho = esquecido). Dá para marcar dias passados.

**Ícone:** fundo preto com símbolo holográfico (opção 10).

## 3. Passo a passo de cada entrega

1. Edite `app.html` (ou um gerador em `tools/`).
2. Aumente `CACHE` em `sw.js` (`carga-vNN`); a próxima versão é a **v136**.
3. Rode `python3 build.py`.
4. Teste com Playwright em `dist/`:
   - sirva com `cd dist && python3 -m http.server 8765` e rode o node com `NODE_PATH=$(npm root -g)`;
   - para pular o login, leia `LOCK.hash` dos scripts da página e grave `sessionStorage['carga.ok']` com ele;
   - para entrar como Samuel, grave `localStorage['carga.perfis']={list:[{id:'samuel',name:'Samuel'},{id:'carol',name:'Carol'}],current:'samuel'}`.
5. Commit e push:
   - Commit com autor Samuel Costa e o rodapé de atribuição da sessão.
   - Troque o committer: `git -c user.name=Claude -c user.email=noreply@anthropic.com commit --amend --no-edit`.
   - Rode `git push -u origin main`.
6. Publique o Artifact com `file_path=/home/user/carga/app.html`, mais `files` se houver imagens novas.
   - Se a publicação for **recusada** porque outra sessão publicou antes: faça o merge de 3 vias com base na sua última versão. Nunca descarte o trabalho da outra sessão.
7. Acompanhe o deploy do Pages em segundo plano:
   `until gh run list -R xSam10-10/Carga --limit 1 --json status,displayTitle -q '.[0].status+" "+.[0].displayTitle' | grep -q "completed vNN"; do sleep 20; done`.
8. Documente: uma linha por versão em `references/funcionalidades.md` e, se mudar regra ou arquitetura, no `SKILL.md` e em `arquitetura.md`.
9. Responda ao usuário em português, curto, dizendo o que mudou e como testar no celular.

## 4. Armadilhas conhecidas

- **iPhone:**
  - A página não rola, quem rola é o `#app`. Use `SC()`.
  - No treino, use `exRefresh(i)` em vez de `rerender()`.
  - Sem isso, as barras pulam e a tela salta.
- **Nomes iguais** no JS: já houve colisão de `fPick` (v64) e `BUILTIN` (v111). Antes de criar uma constante global, procure se o nome já existe.
- **Template strings aninhadas** (`${ctl?`...`:''}`): confira com `node --check` no script extraído antes de publicar.
- **Outras sessões** publicaram no Artifact sem fazer push no GitHub (v122, v124). Sempre faça `git fetch` e `Artifact list` antes de começar.
- **Funções usadas em `load()`** (roda no início, antes do resto do script) precisam ser `function` declaradas, nunca `const`: com `const` dá erro, o `try` engole e o app abre **vazio** e grava por cima dos dados (v135, `packSet`).
- **Testes automáticos:** `tools/teste/README.md` (robô de cliques, desempenho com 600 treinos, estouro de largura). Rode o robô antes de entregas grandes.
- **Proxy:** o `github.io` está bloqueado no ambiente na nuvem; confira o deploy pelo `gh run list`.
- **Áudio transcrito:** "Heavy" ou "Have" = Hevy; "alter" = halter.

## 5. Pendências e ideias em aberto

- Confirmar no iPhone que as correções v129 (barras fixas) e v132 (pulo ao marcar série) resolveram.
- O usuário vai mandar **mais lotes de artes** de exercícios.
- Ofertas que ficaram sem resposta:
  - link para a tela Saúde completa;
  - compartilhar rotinas entre Samuel e Carol (por código, sem servidor);
  - prioridade entre a faixa de reps da fase e a da rotina.
- `roadmap.json` e o painel do roadmap estão desatualizados desde 18/10. Se o usuário pedir, atualize-os a partir de `funcionalidades.md`.

## 6. Texto para colar no chat novo

```
Vamos continuar o projeto Carga (meu app de treino e saúde). O repositório é xSam10-10/Carga no GitHub.
Antes de qualquer coisa, leia a skill do projeto em .claude/skills/carga-app/ — primeiro SKILL.md e depois
references/continuar-novo-chat.md — e siga a rotina de entrega descrita lá (versão atual v135, a próxima é v136).
O app publicado é https://xsam10-10.github.io/Carga/ e a prévia é o Artifact
https://claude.ai/artifact/VtiM8zsMVrkBCHTSnkvoJ6 (republique nele, nunca crie outro).
Faça git fetch e confira se o Artifact tem versão mais nova antes de mexer.
Responda sempre em português, de forma direta.
```

No chat novo, anexe o repositório `xSam10-10/Carga`. No Claude Code, abra a sessão com esse repositório. A skill é carregada sozinha, porque fica dentro do repositório.
