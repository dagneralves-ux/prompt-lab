# PromptLab 3.7 — Dagner UI 3.2

Esta é a versão atual do pacote. Os registros abaixo documentam as etapas anteriores.

A base comum está em `foundation.css`, carregada após o adaptador e o menu. Inter e Tabler estão incluídos localmente. O menu usa 70 px recolhido, 236 px expandido e o limite de 1100 px para desktop. Os controles de expansão têm rótulos acessíveis e ícones correspondentes ao estado.

Consulte `ATUALIZACAO.txt` na raiz para a lista de mudanças, atualização e alcance das verificações. Não há alterações no DS Gestão nem no esquema do banco.

## Histórico das versões

## Dagner UI 1.1

Matriz: DS Gestao V110, especialmente `css/theme-dark-gold.css`. O aplicativo de gestao original nao foi alterado.

## Identidade compartilhada

| Token | Valor de referencia |
|---|---|
| Fundo | #090909 |
| Card | #151515 |
| Superficie secundaria | #1E1E1E |
| Campo | #101010 |
| Menu lateral | #171717 |
| Borda de card | Nenhuma |
| Divisorias | #262626 |
| Borda de campo | #363636 |
| Texto | #F5F5F5 |
| Texto secundario | #AEB4BF |
| Fonte | Inter, com fallback system-ui |
| Raio de card | 21 px |
| Raio de campo | 12 px |
| Botao principal | Formato pill, texto escuro |
| Estado concluido | #4CC58A |
| Estado erro/atraso | #FF7B80 |

## Acentos por produto (proposta)

| App | Cor de marca | Acento no tema escuro |
|---|---|---|
| DS Gestao | #F0AF32 | #F0AF32 (original) |
| Max Control | #8B5CF6 | #A78BFA |
| PromptLab | #FF1018 | #E51E2A |
| RelatPost | #F97316 | #FB923C |
| RefBox | #14B8A6 | #5EEAD4 |
| Dagner Automation | #EF4444 | #FCA5A5 |

Os acentos mais claros preservam a identidade e facilitam a leitura sobre fundos escuros. Verde, vermelho e ambar continuam reservados tambem para estados semanticos, acompanhados de texto. As cores dos aplicativos futuros sao propostas, nao foram aplicadas aos originais.

## Integracao

1. Use `tokens.css` como fonte das variaveis CSS compartilhadas.
2. Adicione `data-app="maxcontrol"` (ou o identificador do produto) ao elemento HTML e carregue `tokens.css` depois do CSS existente.
3. Crie um adaptador CSS especifico para os seletores de cada aplicativo, como `maxcontrol.css`. Nao substitua a logica nem o HTML funcional por um template generico.
4. Preserve os IDs, listeners, chaves de localStorage, formato de backup, SQL, conexoes, logos, icones PWA e URLs de hospedagem.
5. Adapte a navegacao e os grids de acordo com as necessidades reais do produto. No Max Control, a barra lateral expandida preserva filtros de categorias; em telas menores, a navegacao fica horizontal.
6. Mantenha regras de impressao isoladas do tema de tela. Atualize a versao do cache e inclua os arquivos novos no service worker; nunca apague caches de outros produtos.
7. Valide em navegador com dados de teste antes de publicar: criacao e edicao de campanhas, filtros, clientes, marcacoes, backup/restauracao, impressao, sincronizacao em ambiente de teste e responsividade.

## Max Control - piloto

O adaptador foi construido para o Max Control v2 enviado. Ele preserva o CSS e JavaScript originais, adiciona um tema separado, atualiza as cores de PWA e limita a limpeza de cache ao prefixo do Max Control. O logo original permanece no arquivo, com ajuste de brilho somente na exibicao de tela.

Nao ha migracao de dados ou SQL novo. O tema escuro segue a matriz; modo claro nao foi introduzido nesta fase. A versao de producao deve ser validada em navegador antes de substituir os arquivos hospedados.

## Regra visual 1.1 - cards sem contorno

Todos os cards de conteudo devem ter fundo solido e cantos arredondados, sem borda e sem sombra em repouso, conforme o CSS oficial do DS Gestao V110. No hover, apenas brilho suave na cor de destaque do produto, sem contorno. Preservar bordas dos campos, foco acessivel, selecao e indicadores textuais de status. O Max Control recebe essa regra tambem no painel lateral e na superficie do logo.

## PromptLab 3.4
Identidade Dagner PromptLab em vermelho, logo aplicado à navegação e aos ícones do app. Navegação lateral com rótulos no menu expandido e estados de hover/foco animados; biblioteca com contorno e elevação suaves nos cards. Busca, coleções, variáveis, Gemini, backup, modo foco e sincronização continuam usando o JavaScript original. Cache atualizado somente para este aplicativo. Inter local, com fallback para fonte de sistema.


## Dagner UI 2.0 — 3.5
Refinamento visual: hierarquia dos indicadores, cards sem bordas, espaçamento, gráficos e ações.
Mantém a identidade e os ícones aprovados, a estrutura de armazenamento e a integração com os serviços.
DS Gestão V110 permanece como referência, sem alteração.


## Dagner UI 2.1 - versao 3.6
Menu lateral compacto por padrao no desktop; botao expandir/recolher na base. Preferencia local isolada por aplicativo. Mobile preserva o layout responsivo anterior. Novos arquivos rail.css e rail.js. Nenhuma alteracao no schema, sincronizacao ou dados de clientes.


## Dagner UI 3.0 — PromptLab 3.7

- Inter local nos pesos 400 a 800 e ícones Tabler locais, usando os mesmos arquivos-base do DS Gestão.
- Navegação selecionada com ícone vermelho e brilho suave, sem bloco colorido atrás.
- Filtros rápidos de categorias no menu compacto; categorias passam para a lateral quando o menu é expandido. No modo foco, Todos e Favoritos continuam nos filtros rápidos. No celular, a barra principal e os filtros de categoria têm funções distintas.
- Hierarquia mais leve no título, indicadores, categorias e cards. Cartões sem contorno; ações secundárias discretas e botão Copiar sempre no mesmo lugar.
- Editor e janela de IA com cabeçalho e rodapé estáveis, conteúdo rolável, rótulos mais legíveis e campos alinhados.
- Identificadores, armazenamento, backups, variáveis, modelos de IA e sincronização preservados; sem alteração de banco de dados ou SQL.
- Cache atualizado para `promptlab-v3-7-dagnerui-30`, com fontes e ícones incluídos no pacote.

Para atualizar, publique o conteúdo completo desta versão na mesma pasta/URL usada pelo aplicativo e recarregue. Seus dados locais permanecem vinculados ao mesmo navegador e endereço. O DS Gestão original continua inalterado.

## Dagner UI 3.2 — hover e foco

Cards interativos usam contorno discreto em repouso, contorno na cor de marca e brilho suave ao passar o mouse ou navegar por teclado. A elevação é sutil e respeita a preferência por movimento reduzido.

## Dagner UI 3.3 — ajuste de cards e largura

Contêineres de composição mantêm o estado neutro quando o cursor está sobre um card interno. Grades usam largura mínima segura e refluem para evitar conteúdo cortado em telas menores.
