# Mapa de tradução da interface para PT-BR

## Objetivo

Este documento mapeia os textos apresentados ao usuário que precisam ser
traduzidos para português brasileiro.

A tradução deve alterar somente a camada de apresentação. Nomes de variáveis,
comandos, estados do jogo e valores trocados com o backend devem continuar como
estão.

## Escopo definido

### Traduzir

- Textos das páginas de entrada, lobby e partida.
- Botões, títulos, avisos, erros e mensagens de status.
- Instruções dos prompts e explicações das regras.
- Metadados vistos no navegador ou ao compartilhar a página.
- Textos alternativos (`alt`) usados por leitores de tela.
- Textos dinâmicos montados com nomes de jogadores, cargos, partidos e papéis.

### Preservar

- `Secret Hitler` e `SECRET-HITLER.FAMILIASOUSA.COM.BR`, por serem o nome do jogo/site.
- **`Ja!` e `Nein` nas cartas de votação**, para manter a ambientação alemã.
  O complemento acessível atual, `Yes`/`No`, deve ser traduzido, mas `Ja!` e
  `Nein` permanecem.
- Nomes próprios, URLs, nomes de serviços e licenças: GitHub, Fly.io,
  Creative Commons e CC BY-NC-SA 4.0.

### Fora do escopo

- Textos incorporados em imagens PNG, GIF ou SVG.
- Comentários, documentação técnica e nomes do código-fonte.
- Logs do console, mensagens de analytics e mensagens de exceção para
  desenvolvedores.
- Tradução do protocolo entre frontend e backend.

## Regra técnica mais importante

Os valores abaixo fazem parte da lógica ou do protocolo e **não devem ser
traduzidos diretamente**:

- Papéis e partidos: `LIBERAL`, `FASCIST`, `HITLER`.
- Estados como `CHANCELLOR_NOMINATION` e `LEGISLATIVE_PRESIDENT`.
- Comandos WebSocket como `start-game`, `register-vote` e
  `nominate-chancellor`.
- Tipos de baralho `DRAW` e `DISCARD`.
- Tipos de política enviados pelo backend.

Quando um desses valores aparecer na tela, deve ser convertido por uma função
ou tabela apenas para exibição. Exemplo conceitual:

```ts
const roleLabel = {
  LIBERAL: "Liberal",
  FASCIST: "Fascista",
  HITLER: "Hitler",
};
```

Isso é especialmente necessário em `RoleAlert.tsx`, `Player.js`,
`InvestigationAlert.js` e `PolicyEnactedAlert.js`.

## Arquivos que precisam de alteração

### 1. Fluxo principal da aplicação

#### `frontend/src/App.tsx`

É o principal ponto da tradução e concentra textos de todas as etapas.

| Linhas aproximadas | Área | Conteúdo a traduzir |
|---|---|---|
| 379-412 | Reconexão | Avisos de perda de conexão e desconexão do lobby. |
| 501-504 | WebSocket | Erro ao tentar enviar uma ação sem conexão. |
| 557-675 | Entrada/criação | `Connecting...` e todos os erros ao entrar ou criar uma sala. |
| 695-734 | Página inicial | Títulos, campos e botões para entrar/criar lobby. |
| 736-756 | Anúncio dos bots | Título, descrição, pedido de feedback e observação sobre o beta. |
| 778 | Lista do lobby | Sufixo `[Host]`. Não alterar o nome do jogador. |
| 854 | Snackbar | Confirmação `Copied!`. |
| 890-969 | Lobby | Código, convite, jogadores, troca de ícone, início/saída da partida e links. |
| 989-1017 | Execução | Títulos, explicações e botão de confirmação. |
| 1134-1365 | Fases da partida | Faixas de evento, mensagens de espera e resultados de poderes presidenciais. |
| 1302-1308 | Eleição especial | Resultado dinâmico com nomes de jogadores. |
| 1331-1343 | Investigação | Resultado dinâmico para o alvo e os demais jogadores. |
| 1430-1473 | Vitória | Mensagens de vitória, textos alternativos e botão para voltar ao lobby. |
| 1573-1596 | Contagem de votos | Contagem, voto aprovado e voto rejeitado. |
| 1745-1772 | Tabuleiro | Botão `END TERM` e valores `DRAW`/`DISCARD` passados ao baralho. |

Observações:

- As strings de `ReactGA.event`, `console.*` e `throw new Error(...)` não são
  mostradas ao jogador e não precisam ser traduzidas.
- `DRAW` e `DISCARD` são usados pela lógica de `Deck.js`; não devem ser
  substituídos na chamada. A tradução deve acontecer somente ao montar o texto
  de exibição ou acessibilidade.
- O código atual adiciona `[Host]` quando `i !== 0`, embora o comentário diga
  que o primeiro jogador é o VIP. Antes de traduzir esse rótulo, vale validar
  se essa condição está correta.

### 2. Conteúdo institucional da página inicial

#### `frontend/src/LoginPageContent.js`

- Linhas 26-28: textos alternativos dos GIFs.
- Linhas 34-40: título e apresentação do jogo.
- Linhas 49-64: licença, créditos, links do projeto e aviso para reportar bugs.

As imagens não serão alteradas; somente os textos HTML e seus `alt`.

### 3. Prompts e alertas da partida

#### `frontend/src/custom-alert/VotingPrompt.tsx`

- Linhas 100-139: título, nomeação, instrução de voto e alertas críticos.
- Linhas 157 e 166: manter `Ja!` e `Nein`; traduzir somente os complementos
  acessíveis `Yes` e `No`.

#### `frontend/src/custom-alert/SelectPlayerPrompt.tsx`

- Linhas 101-116: nomeação de chanceler e alerta de vitória fascista.
- Linhas 148-163: investigação de lealdade.
- Linhas 184-187: eleição especial.
- Linhas 205-215: execução e condição de vitória liberal.

#### `frontend/src/custom-alert/PresidentLegislativePrompt.tsx`

- Linhas 53-57: sessão legislativa, instrução e botão de descarte.

#### `frontend/src/custom-alert/ChancellorLegislativePrompt.tsx`

- Linhas 67-69: erro sobre desbloqueio do veto.
- Linhas 78-93: sessão legislativa, instruções e aviso de veto.
- Linhas 106 e 116: botões de veto e promulgação.

#### `frontend/src/custom-alert/VetoPrompt.tsx`

- Linhas 39-66: título e explicações das consequências do veto.
- Linhas 74-80: botões de rejeitar e aceitar.

#### `frontend/src/custom-alert/RoleAlert.tsx`

- Linhas 24-40: descrições acessíveis das cartas de papel.
- Linhas 43-57: instruções específicas para Liberal, Fascista e Hitler.
- Linhas 117-127: título `YOU ARE`, papel dinâmico e botão.

O valor de `this.props.role` vem do protocolo. É necessário usar um rótulo
traduzido na interface sem alterar o valor original.

#### `frontend/src/custom-alert/ElectionTrackerAlert.js`

- Linhas 25-38: falha do legislativo e explicação do marcador eleitoral.
- Linhas 44-49: textos alternativos do tabuleiro e marcador.

#### `frontend/src/custom-alert/PolicyEnactedAlert.js`

- Linhas 44-46: título e botão.
- Linhas 62-82: descrições acessíveis da política e da pasta.

O tipo da política deve continuar com o valor original; somente a descrição
montada para o `alt` deve usar “liberal” ou “fascista” em português.

#### `frontend/src/custom-alert/InvestigationAlert.js`

- Linhas 33-34: descrição acessível dinâmica.
- Linhas 45-58: título, resultado com nome/partido e botão.

`this.props.party` chega como `LIBERAL` ou `FASCIST`. Criar um rótulo de
apresentação em vez de exibir o valor bruto.

#### `frontend/src/custom-alert/PeekPrompt.tsx`

- Linhas 47-50: título, explicação das três próximas políticas e botão.

#### `frontend/src/custom-alert/IconSelection.tsx`

- Linhas 168-189: ícones extras, instrução de desbloqueio, texto do tweet e
  estado de carregamento.
- Linhas 202-219: agradecimento, texto do tweet e carregamento.
- Linhas 230-234: título e instrução para selecionar o visual.

O rótulo do botão gerado pelo widget do Twitter pode vir da biblioteca externa.
O texto configurado na opção `text` está no repositório e deve ser traduzido.

#### `frontend/src/custom-alert/ButtonPrompt.js`

- Linha 50: botão padrão `CONFIRM`.
- Linha 31: fallback `LABEL GOES HERE`; apesar de ser um placeholder de
  desenvolvimento, pode aparecer se algum prompt não informar um título.

#### `frontend/src/custom-alert/PlayerDisplayPrompt.js`

- Linha 53: botão padrão `CONFIRM`.

### 4. Jogadores, papéis e estados

#### `frontend/src/player/PlayerDisplay.tsx`

- Linhas 39-61: estados visíveis `EXECUTED` e `SEARCHED`.
- Linhas 87-94: estado `TERM LIMITED`.
- Linhas 265-270: cargos `CHANCELLOR` e `PRESIDENT`.

Essas strings são retornadas por filtros e depois exibidas no cartão do
jogador. A lógica dos filtros permanece igual; somente seus rótulos mudam.

#### `frontend/src/player/Player.js`

- Linhas 58-60 e 117-130: papel exibido e sufixo `(you)`.
- Linhas 156-160: nome do papel mostrado no cartão.
- Linhas 219-225: textos padrão que podem aparecer como fallback.

Não traduzir as constantes locais usadas nos `switch`. Criar uma função para
converter o papel para um rótulo em PT-BR.

### 5. Tabuleiro, baralhos e políticas

#### `frontend/src/util/PlayerPolicyStatus.js`

- Linhas 29-48: `Players`, `Unenacted Policies` e textos alternativos dos
  partidos/papéis.

#### `frontend/src/util/PolicyDisplay.js`

- Linhas 13 e 27-31: descrição acessível de política liberal/fascista e
  instrução para selecioná-la.

#### `frontend/src/board/Board.js`

- Linhas 72-90: textos alternativos das políticas aprovadas e posição do
  marcador eleitoral.

#### `frontend/src/board/Deck.js`

- Linhas 88-110: textos alternativos das cartas, baralho de compra e descarte.

`deckType` contém `DRAW` ou `DISCARD` e também controla qual imagem é usada.
Traduzir por mapeamento apenas dentro do texto alternativo.

### 6. Componentes compartilhados

#### `frontend/src/util/AnnouncementBox.js`

- Linha 34: cabeçalho padrão `NEW!`, usado atualmente no anúncio dos bots.

#### `frontend/src/event-bar/EventBar.js`

- Linha 38: mensagem padrão `CHANCELLOR NOMINATION`.

As mensagens reais normalmente vêm de `App.tsx`, mas o fallback também deve
ficar em português.

#### `frontend/src/util/MaxLengthTextField.js`

- Linhas 72-74: textos padrão `Label` e `Prompt Here`.

Os rótulos usados hoje são fornecidos por `App.tsx`, mas os fallbacks devem ser
traduzidos para evitar inglês em usos futuros.

### 7. Textos alternativos dos retratos

#### `frontend/src/assets/index.ts`

- Linhas 77-98: descrição acessível de cada retrato.

Esses textos não estão incorporados nas imagens; são lidos por tecnologias
assistivas, portanto permanecem no escopo. Os arquivos SVG/PNG não precisam ser
editados.

### 8. Metadados e conteúdo fora do React

#### `frontend/public/index.html`

- Linha 2: alterar `lang="en"` para `lang="pt-BR"`.
- Linhas 8-14: descrição e metadados de compartilhamento.
- Linha 31: título da aba.
- Linha 34: aviso para usuários sem JavaScript.

O nome `Secret Hitler Online` pode ser preservado dentro dos títulos.

#### `frontend/src/util/HelmetMetaData.js`

- Linhas 13-17: descrição padrão para mecanismos de busca e
  compartilhamento.
- Linhas 49-52: palavras-chave, se a estratégia de SEO também for localizada.

#### `frontend/public/manifest.json`

Revisado. `name` e `short_name` contêm apenas o nome próprio do jogo e podem ser
mantidos. Não há frases em inglês para traduzir.

## Arquivo duplicado/não utilizado

#### `frontend/src/TextStore.json`

Contém instruções em inglês para os três papéis, mas atualmente não é importado
por nenhum arquivo. O mesmo conteúdo está duplicado em `RoleAlert.tsx`.

Ao implementar a tradução, escolher uma das opções:

1. centralizar os textos nesse arquivo e passar a utilizá-lo; ou
2. removê-lo em uma limpeza separada e centralizar os textos em outro módulo.

Mesmo não aparecendo hoje, ele não deve permanecer como uma segunda fonte
desatualizada de conteúdo.

## Arquivos revisados que não precisam de tradução

- `frontend/src/constants/index.ts`: constantes de protocolo e lógica.
- `frontend/src/types/*`: tipos e valores compartilhados com o backend.
- `frontend/src/utils/index.tsx`: somente lógica.
- `frontend/src/status-bar/StatusBar.js`: apenas renderiza mensagens recebidas.
- `frontend/src/custom-alert/CustomAlert.js`: apenas estrutura visual.
- Arquivos CSS: não foi encontrado texto de interface gerado por CSS.
- `frontend/src/serviceWorker.js`: o service worker está desregistrado e as
  frases encontradas são logs, não conteúdo da tela.
- `backend/src/main/java/server/SecretHitlerServer.java`: as respostas HTTP são
  convertidas pelo frontend em mensagens próprias, e os motivos de fechamento
  do WebSocket não são exibidos atualmente.

Se futuramente o frontend passar a mostrar diretamente o corpo de uma resposta
ou o motivo de fechamento do WebSocket, a tradução deve ocorrer na camada de
apresentação, usando status/códigos estáveis em vez de depender da frase em
inglês enviada pelo backend.

## Ordem sugerida de implementação

1. Criar um módulo central de textos PT-BR e mapeadores para papel, partido,
   política e tipo de baralho.
2. Traduzir `App.tsx`, cobrindo entrada, lobby, status da partida e vitórias.
3. Traduzir os prompts em `frontend/src/custom-alert/`.
4. Traduzir cartões de jogadores, tabuleiro e componentes compartilhados.
5. Traduzir textos alternativos e metadados.
6. Resolver a duplicação de `TextStore.json`.
7. Revisar visualmente textos longos e botões em telas pequenas.

## Checklist de validação

- [ ] Criar uma sala e entrar por código/link.
- [ ] Simular lobby cheio, inexistente, em andamento e nome duplicado.
- [ ] Verificar perda e retomada de conexão.
- [ ] Conferir seleção de ícone e anúncio dos bots.
- [ ] Conferir papéis Liberal, Fascista e Hitler.
- [ ] Conferir nomeação, votação e resultado dos votos.
- [ ] Confirmar que as cartas continuam mostrando `Ja!` e `Nein`.
- [ ] Conferir as fases legislativas de presidente e chanceler.
- [ ] Conferir veto, marcador eleitoral e promulgação automática.
- [ ] Conferir investigação, eleição especial, execução e espionagem do
  baralho.
- [ ] Conferir todas as condições de vitória.
- [ ] Navegar com leitor de tela ou inspecionar todos os textos `alt`.
- [ ] Validar título, descrição, idioma do HTML e preview de compartilhamento.
- [ ] Confirmar que comandos e payloads WebSocket continuam inalterados.
