# UX Spec v2 — midialogia.social

## Contexto

midialogia.social e uma rede privada para cerca de 650 egressos de Midialogia da UNICAMP. O produto precisa priorizar:

- uso recorrente em celular
- leitura rapida em dark mode
- descoberta de pessoas, disciplinas e trabalhos
- registro historico do curso e da producao da comunidade
- tom institucional, mas calor humano de rede de ex-alunos

O estado atual do produto ja entrega:

- autenticacao, verificacao e aprovacao manual
- feed simples de atividade
- rede de membros com busca
- biblioteca generica de conteudo com creditos
- perfil com edicao

Esta v2 reorganiza a arquitetura para refletir melhor o dominio academico e profissional de Midialogia.

---

## 1. Navegacao

## Principio de IA

O produto tem 7 destinos principais:

1. Feed
2. Rede
3. Disciplinas
4. Professores
5. Trabalhos
6. Biblioteca
7. Perfil

Como 7 itens sao demais para uma bottom bar legivel em mobile, a navegacao deve ser dividida entre:

- destinos de uso frequente e cotidiano
- destinos de consulta e exploracao

## Estrutura proposta

### Mobile

Barra inferior fixa com 5 itens:

1. Feed
2. Rede
3. Trabalhos
4. Biblioteca
5. Perfil

Ponto de entrada secundario:

- botao "Explorar" no topo de Feed, Rede, Trabalhos e Biblioteca
- abre um bottom sheet com:
  - Disciplinas
  - Professores
  - filtros salvos
  - atalhos recentes

Racional:

- `Feed`, `Rede`, `Trabalhos`, `Biblioteca` e `Perfil` concentram uso recorrente
- `Disciplinas` e `Professores` sao mais consultivos e funcionam melhor como destinos de exploracao

### Desktop

Sidebar fixa a esquerda.

Ordem:

1. Feed
2. Rede
3. Trabalhos
4. Biblioteca
5. Disciplinas
6. Professores
7. Perfil

Area inferior da sidebar:

- busca global
- notificacoes futuras
- sair

Racional:

- desktop comporta navegacao completa sem esconder destinos
- sidebar permite destacar contexto academico sem competir com conteudo

## Comportamento de navegacao

- item ativo sempre com label, icone e marcador lateral ou superior
- rotas filhas herdam destaque do pai
- acao primaria contextual no topo da pagina
  - Feed: publicar atualizacao no futuro
  - Trabalhos: enviar trabalho
  - Perfil: editar perfil
  - Biblioteca: adicionar item
- busca global no desktop e busca contextual no mobile

## Rotulagem

- usar `Rede` em vez de `Roster`
- usar `Biblioteca` para textos, artigos e producao publicada
- usar `Trabalhos` para obras, projetos e producoes ligadas a disciplinas ou autoria
- manter `Perfil` singular

---

## 2. Layouts por rota

## Shell comum

### Mobile

- header sticky compacto
- titulo da rota
- acao principal a direita
- busca ou filtros em sheet
- bottom bar fixa
- espacamento final para nao colidir com a barra

### Desktop

- sidebar fixa
- topo da area de conteudo com:
  - titulo
  - subtitulo curto
  - busca
  - acao principal
- largura maxima por pagina:
  - feed e perfis: `max-w-3xl`
  - listagens: `max-w-7xl`
  - formularios: `max-w-3xl`

## /feed — activity feed

### Objetivo

Dar sensacao de rede viva e orientar descoberta.

### Estrutura

Topo:

- titulo `Feed`
- subtitulo `Novidades da rede, disciplinas e trabalhos`
- CTA secundaria `Explorar`

Blocos:

1. composer futuro
   - opcional na primeira entrega
   - placeholder: "Compartilhe uma atualizacao, chamada ou conquista"
2. feed principal
   - cards cronologicos
3. rail de destaque
   - mobile: carrossel horizontal acima do feed
   - desktop: coluna lateral

### Tipos de evento

- novo membro aprovado
- perfil atualizado
- novo trabalho publicado
- trabalho vinculado a disciplina
- novo item na biblioteca
- disciplina atualizada

### Card de feed

- avatar ou thumbnail
- frase humana curta
- metadata secundaria
  - ano
  - disciplina
  - autor
  - tempo relativo
- CTA contextual
  - ver perfil
  - ver trabalho
  - ver disciplina

### Estados

- vazio: explica para que serve o feed
- primeiro uso: sugere seguir turmas, disciplinas e professores

## /roster — rede

### Objetivo

Permitir encontrar qualquer egresso rapidamente entre os 650 membros.

### Estrutura

Topo:

- titulo `Rede`
- contador total `650 membros`
- busca por nome

Faixa de filtros:

- turma
- nome
- cidade
- area de atuacao
- organizacao
- tem trabalhos publicados? sim/nao

Resultados:

- mobile: lista de cards 2 colunas apenas em telas medias; em telas pequenas, 1 coluna e melhor para legibilidade
- desktop: grade 4 a 5 colunas

### Card de membro

- avatar
- nome
- turma
- cargo atual
- organizacao
- cidade
- indicador de quantidade de trabalhos

### Interacoes

- busca instantanea
- filtros em sheet no mobile
- ordenacao:
  - alfabetica
  - turma recente
  - turma antiga
  - mais trabalhos

### Melhorias sobre o estado atual

- reduzir dependencia de truncamento agressivo
- priorizar descoberta por area e turma, nao so por cidade
- explicitar tamanho do acervo de cada pessoa

## /disciplines

### Objetivo

Virar memoria navegavel do curso.

### Estrutura

Topo:

- titulo `Disciplinas`
- subtitulo `Ementas, leituras, historico e trabalhos relacionados`
- busca por nome ou codigo

Filtros:

- curso / eixo
- semestre
- obrigatoria / eletiva
- professor
- ativa / historica

Resultados:

- lista de cards densos

### Card de disciplina

- nome
- codigo se existir
- semestre tipico
- linha curta da ementa
- professores associados
- contadores:
  - leituras
  - trabalhos
  - anos ofertados

### Ordenacao

- A-Z
- semestre
- mais trabalhos
- mais recentes

## /disciplines/[id]

### Objetivo

Ser a pagina-arquivo da disciplina.

### Estrutura

Hero:

- nome da disciplina
- codigo
- semestre
- eixo
- status ativa / historica

Secoes:

1. Visao geral
   - ementa completa
   - objetivos
   - observacoes curriculares
2. Leituras
   - lista de PDFs e links externos
   - tipo: texto base, complementar, artigo, capitulo
3. Trabalhos produzidos
   - grade ou lista
   - filtro por ano
4. Historico de professores
   - linha do tempo por ano / oferta
5. Metadados
   - anos em que foi ofertada
   - disciplinas relacionadas

### CTA

- sugerir nova leitura
- vincular trabalho existente
- reportar informacao desatualizada

## /professors

### Objetivo

Consultar rapidamente professores e seu vinculo com a memoria do curso.

### Estrutura

Topo:

- titulo `Professores`
- busca por nome

Filtros:

- ativo / historico
- area
- disciplinas lecionadas

Resultados:

- mobile: lista de cards
- desktop: grade de cards largos

### Card de professor

- foto
- nome
- bio curta
- areas
- numero de disciplinas associadas

## /professors/[id]

### Objetivo

Concentrar biografia curta e historico docente.

### Estrutura

Hero:

- foto
- nome
- cargo ou vinculacao
- website / contato institucional

Secoes:

1. Bio
2. Disciplinas por ano
   - agrupadas por ano
   - cada item leva para a disciplina
3. Materiais e referencias
   - opcional
4. Trabalhos relacionados
   - trabalhos produzidos em disciplinas ministradas

## /trabalhos

### Objetivo

Ser o arquivo central da producao dos alunos e egressos.

### Estrutura

Topo:

- titulo `Trabalhos`
- busca por titulo, membro ou disciplina
- CTA `Enviar trabalho`

Filtros:

- tipo
- disciplina
- membro
- ano
- status de publicacao

Resultados:

- mobile: cards em 1 coluna
- tablet/desktop: 2 a 4 colunas

### Card de trabalho

- thumbnail ou placeholder por tipo
- titulo
- tipo
- ano
- disciplina associada
- creditos principais
- badge se veio de disciplina

### Ordenacao

- mais recentes
- mais antigos
- A-Z
- por disciplina

## /trabalhos/new

### Objetivo

Permitir submissao simples e creditar corretamente varias pessoas.

### Estrutura

Formulario em etapas:

1. Basico
   - titulo
   - ano
   - descricao curta
   - capa / thumbnail
2. Classificacao
   - tipo de trabalho
   - disciplina relacionada
   - tags
3. Creditos
   - autores e papeis
4. Midia e links
   - video
   - audio
   - PDF
   - imagens
5. Revisao

### Regras de UX

- autocomplete de membros
- selecionar disciplina e opcional, mas fortemente sugerido
- tipo com busca + opcao `Sugerir novo tipo`
- auto-save local em caso de abandono

### Estado apos envio

- mensagem clara de moderacao se necessario
- CTA para ver trabalho ou enviar outro

## /trabalhos/[id]

### Objetivo

Dar contexto completo para uma obra.

### Estrutura

Hero:

- titulo
- tipo
- ano
- disciplina vinculada
- autores principais

Midia:

- player, galeria ou preview conforme formato

Secoes:

1. Descricao
2. Creditos completos
3. Disciplina relacionada
4. Links externos
5. Trabalhos relacionados

### Metadados

- formato
- duracao ou extensao
- idioma
- palavras-chave

## /library — biblioteca

### Objetivo

Separar acervo bibliografico e publicacoes de obras/projetos.

### Estrutura

Topo:

- titulo `Biblioteca`
- subtitulo `Textos, artigos, TCCs, capitulos e publicacoes`
- CTA `Adicionar item`

Filtros:

- tipo de texto
- autor
- ano
- disciplina associada
- tema

Resultados:

- lista compacta no mobile
- grade ou tabela de leitura no desktop

### Card / linha de biblioteca

- titulo
- autor(es)
- tipo
- ano
- disciplina relacionada
- CTA `Ler PDF` ou `Abrir link`

### Nota estrategica

Hoje a biblioteca esta modelada como `content` generico. Em v2, `Biblioteca` deve ter identidade propria. Se a camada de dados nao puder mudar no curto prazo, o front deve ao menos separar visualmente:

- obras / trabalhos
- textos / publicacoes / materiais

## /profile

### Objetivo

Ser a pagina profissional e comunitaria do membro, nao um formulario excessivo.

### Estrutura

Hero:

- avatar
- nome
- pronomes opcional
- turma
- cargo atual
- organizacao
- cidade
- CTA `Editar perfil`

Secoes:

1. Bio
2. Contato
3. Trabalhos
4. Disciplinas relacionadas
   - opcional futuro
5. Links externos

### Edicao

Edicao em tela dedicada ou sheet full-screen no mobile. Melhor que misturar visualizacao e edicao no mesmo fluxo.

---

## 3. Perfil de membro

## Principio

Perfil precisa responder rapido:

- quem e essa pessoa?
- de qual turma?
- no que trabalha hoje?
- como entrar em contato?
- quais trabalhos dela estao na rede?

## Campos que devem ficar

### Essenciais

- `full_name`
- `display_name`
- `avatar_url`
- `cohort_year`
- `bio`
- `current_role`
- `current_organization`
- `current_location`
- `contact_email`
- `linkedin_url`
- `portfolio_url`
- `pronouns` opcional
- `linked trabalhos` via creditos

### Administrativos, fora do foco do perfil publico

- status
- auth_user_id
- transcript_url
- verified_at
- is_admin
- notify_on_update
- accept_news

Esses campos nao devem competir com a experiencia de perfil.

## Campos a cortar, fundir ou rebaixar

### `notable_projects`

Recomendacao: remover como campo livre dedicado.

Motivo:

- duplica a funcao de `trabalhos`
- tende a virar texto solto, dificil de filtrar e manter
- melhor destacar trabalhos vinculados e permitir fixar 3 em destaque

Substituicao:

- secao `Trabalhos em destaque`
- usuario seleciona ate 3 trabalhos ja cadastrados

### `papers_published`

Recomendacao: remover como textarea no perfil.

Motivo:

- mistura producao academica com biografia
- nao escala
- dificulta busca estruturada

Substituicao:

- itens publicados devem morar em `Biblioteca`
- perfil mostra automaticamente `Publicacoes deste membro`

### `portfolio_url`

Recomendacao: manter.

Motivo:

- e um atalho de alto valor para profissionais criativos
- simples de entender
- complementa, nao duplica, os trabalhos cadastrados

### `linkedin_url`

Recomendacao: manter.

Motivo:

- util para networking profissional
- reconhecivel pelos egressos e recrutadores internos

### `contact_email`

Recomendacao: manter com controle de visibilidade.

Opcoes de privacidade:

- visivel para membros verificados
- oculto
- preferir contato via LinkedIn / portfolio

## Estrutura final recomendada do perfil

### Cabecalho

- avatar
- nome
- turma
- cargo + organizacao
- cidade

### Sobre

- bio curta, 280 a 600 caracteres

### Contato

- email
- LinkedIn
- portfolio

### Trabalhos

- todos os trabalhos vinculados
- destaque de ate 3

### Publicacoes

- puxadas da Biblioteca, nao digitadas manualmente

---

## 4. Tipos de trabalho

## Objetivo

Os tipos precisam ser amplos o suficiente para cobrir a producao do curso, mas estruturados o bastante para filtros e analytics.

## Categorias iniciais recomendadas

- filme
- video
- serie / TV
- documentario
- animacao
- fotografia
- ensaio fotografico
- audio
- podcast
- radio
- trilha / desenho de som
- instalacao
- performance
- interativo / nova midia
- jogo
- site / web
- app
- visualizacao de dados
- texto
- reportagem
- artigo academico
- TCC
- livro / capitulo
- curadoria
- pesquisa
- exposicao
- identidades visuais
- campanha / peca de comunicacao
- outro

## Modelo de classificacao

Usar dois niveis:

1. tipo principal
2. formato opcional

Exemplos:

- tipo principal `audiovisual`, formato `documentario`
- tipo principal `texto`, formato `reportagem`
- tipo principal `som`, formato `podcast`

Se o banco atual aceitar apenas um campo de tipo, iniciar com uma lista plana e planejar migracao futura.

## Fluxo de adicao crowd-sourced

### No formulario

Campo `Tipo de trabalho` com:

- busca por tipos existentes
- lista de mais usados
- opcao final `Nao encontrei. Sugerir novo tipo`

### Quando o membro sugere novo tipo

Subfluxo leve:

- nome do novo tipo
- categoria pai sugerida
- exemplo opcional

### Comportamento do sistema

- trabalho pode ser salvo com estado `tipo pendente`
- admin recebe fila de aprovacao
- admin pode:
  - aprovar como novo tipo
  - fundir com tipo existente
  - renomear antes de aprovar

### Regras de governanca

- mostrar tipos aprovados primeiro
- evitar sinonimos duplicados
- manter slug estavel
- exibir historico interno de fusoes

### UX para o membro

- mensagem clara:
  - `Seu tipo foi enviado para revisao. Enquanto isso, o trabalho ficara marcado como "tipo pendente".`

---

## 5. Fluxos de usuario

## Fluxo 1 — Cadastro

### Estado atual observado

O cadastro atual pede muitos campos antes de a pessoa sequer entrar. Isso aumenta friccao.

### Fluxo recomendado

1. usuario acessa `Criar conta`
2. informa:
   - nome completo
   - ano de ingresso
   - email
   - senha
   - telefone
   - aceite de termos
3. sistema envia confirmacao de email
4. tela `Verifique seu e-mail`
5. usuario confirma
6. conta entra em `analise`
7. admin verifica vinculacao com a comunidade
8. conta e aprovada
9. usuario recebe email e entra pela primeira vez

### Ajuste importante

Mover campos longos e opcionais para o onboarding de perfil, nao para o cadastro inicial.

## Fluxo 2 — Verificacao

### Objetivo

Reduzir ansiedade apos cadastro.

### Tela de verificacao deve mostrar

- status atual: `Email confirmado`, `Cadastro em analise`, `Aprovado`
- prazo esperado
- o que acontece depois
- contato de suporte discreto

### Quando aprovado

Primeiro login direciona para onboarding de perfil, nao direto para feed.

## Fluxo 3 — Primeiro setup de perfil

### Etapas

1. foto
2. nome de exibicao
3. bio curta
4. cargo / organizacao / cidade
5. contato e links
6. interesses ou areas
7. sugestao para cadastrar primeiro trabalho

### Regra

- tornar obrigatorios apenas os campos que aumentam valor de rede
- mostrar barra de progresso
- permitir pular campos opcionais

## Fluxo 4 — Navegar pela rede

### Entrada mais comum

- usuario cai no Feed
- ve destaques
- toca em uma pessoa ou trabalho
- aprofunda via Rede, Trabalhos, Disciplinas

### Atalhos desejados

- da disciplina para os trabalhos
- do trabalho para os membros
- do membro para a disciplina relacionada

Esse triangulo e o coracao do produto:

- pessoa
- disciplina
- trabalho

## Fluxo 5 — Enviar um trabalho

### Sequencia

1. usuario toca `Enviar trabalho`
2. preenche basico
3. escolhe tipo
4. vincula disciplina
5. adiciona creditos
6. envia links e arquivos
7. revisa
8. publica ou envia para moderacao

### Validacoes principais

- titulo obrigatorio
- ao menos um credito
- ano recomendado
- disciplina opcional, mas sugerida
- tipo obrigatorio

### Pos-envio

Mostrar:

- confirmacao de sucesso
- preview do card publicado
- sugestao `Adicionar outro trabalho`
- sugestao `Completar seu perfil`

---

## Recomendacoes de UX transversais

## Hierarquia de valor

A plataforma fica mais forte quando privilegia relacoes entre entidades, nao campos isolados.

Priorizar links entre:

- membros
- trabalhos
- disciplinas
- professores
- itens da biblioteca

## Tom visual

- dark mode com contraste alto, mas sem preto puro em tudo
- cards com borda sutil e densidade consistente
- cor de acento unica e reconhecivel
- miniaturas e avatares grandes o suficiente para criar memoria visual

## Busca e filtros

- busca sempre no topo
- filtros colapsados no mobile
- chips ativos sempre visiveis
- botao claro para limpar tudo

## Moderacao

- qualquer conteudo crowd-sourced precisa de estados claros:
  - pendente
  - aprovado
  - rejeitado
  - precisa de ajuste

## Acessibilidade

- fontes minimas confortaveis no mobile
- alvos de toque de 44px ou mais
- labels sempre visiveis
- nao depender apenas de cor para estado

---

## Prioridades de implementacao

## Fase 1

- revisar navegacao para 5 tabs mobile + sidebar desktop
- separar semanticamente `Trabalhos` de `Biblioteca`
- reformular perfil removendo `notable_projects` e `papers_published` como textareas
- criar listagem de `Trabalhos`
- criar formulario `Trabalhos/new`

## Fase 2

- criar listagens e detalhes de `Disciplinas`
- criar listagens e detalhes de `Professores`
- adicionar relacoes cruzadas entre trabalho, disciplina e perfil

## Fase 3

- busca global
- tipos crowd-sourced com aprovacao
- onboarding guiado de primeiro perfil
- feed enriquecido com eventos de disciplinas e trabalhos

---

## Decisoes finais recomendadas

- `portfolio_url`: manter
- `linkedin_url`: manter
- `contact_email`: manter com privacidade
- `notable_projects`: cortar e substituir por trabalhos em destaque
- `papers_published`: cortar do perfil e mover para Biblioteca
- `Disciplinas` e `Professores`: entrar como destinos de exploracao no mobile e itens de primeira classe no desktop
- `Trabalhos`: virar eixo central do produto, ao lado de Rede
