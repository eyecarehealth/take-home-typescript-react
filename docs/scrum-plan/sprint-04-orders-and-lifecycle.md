# Sprint 04 - Orders and Lifecycle

## Sprint Goal

Entregar o dominio de pedidos de ponta a ponta, com criacao real, maquina de estados estrita, auditoria operacional e atribuicao manual de entregadores.

## Status

Esta sprint foi implementada na branch `sprint-04-orders-and-lifecycle` e depois mergeada em `main` pela PR `#4 feat: implement sprint 04 orders and lifecycle`.

O estado atual da entrega e este:

- o backend ja expoe `GET /api/orders`, `GET /api/orders/:id`, `POST /api/orders`, `PATCH /api/orders/:id/status` e `PATCH /api/orders/:id/assign`
- o modulo de pedidos agora possui controller, repository, mapper, DTOs, regras de lifecycle e cobertura de testes de servico e e2e
- a criacao de pedidos calcula `totalAmount` no backend, registra snapshot de `unitPrice` e bloqueia produtos indisponiveis com `422 UNAVAILABLE_PRODUCT`
- a state machine de pedidos esta codificada com matriz estrita de transicoes, persistencia de `order_status_events` e preenchimento controlado de `deliveredAt`
- a atribuicao manual de entregadores ja respeita pedido em `ready`, entregador ativo e indisponibilidade por pedido `delivering`
- o frontend substituiu o placeholder de `/orders` por uma tela real em split view, com filtros, listagem, painel lateral, detalhe, criacao, atribuicao e acoes contextuais
- a tela de pedidos opera em modo leitura para `viewer` e com escrita apenas para `admin`
- ha testes frontend para renderizacao read-only, filtros, criacao, transicao de status e atribuicao manual

Observacao importante: o checkout local atual ja contem a entrega de sprint 04 em `main`, mas tambem possui mudancas locais em andamento da sprint 05 que nao devem ser confundidas com o escopo desta sprint.

## Repository Baseline Confirmed

Os seguintes pontos foram verificados no repositorio e devem ser tratados como base existente para esta sprint:

- `backend/prisma/schema.prisma` ja contem os modelos `Order`, `OrderItem` e `OrderStatusEvent`, com `deliveredAt`, relacao opcional com `DeliveryPerson` e indices para filtros e analytics
- `backend/prisma/seed.ts` ja cria pedidos, snapshots de `unitPrice`, `totalAmount`, `deliveryPersonId` e eventos de status a partir do seed
- `seed/data.json` ja oferece massa com pedidos em varios status, incluindo `ready`, `delivering`, `delivered` e `cancelled`
- `backend/src/common/enums/order-status.enum.ts` ja centraliza os status aceitos pelo dominio
- `backend/src/orders/dto/list-orders-query.dto.ts` ja define paginacao, filtro por status, faixa de datas e ordenacao basica
- `backend/src/common/errors/app-error-code.enum.ts` ja inclui `ORDER_NOT_FOUND`, `INVALID_STATUS_TRANSITION`, `UNAVAILABLE_PRODUCT`, `DELIVERY_PERSON_INACTIVE`, `DELIVERY_PERSON_UNAVAILABLE` e `ORDER_ASSIGNMENT_NOT_ALLOWED`
- `backend/src/app.module.ts` ja registra `OrdersModule`, entao o dominio esta na composition root
- `frontend/src/app/router.tsx` ja registra a rota protegida `/orders`
- `frontend/src/pages/orders-page.tsx` foi substituido por uma tela operacional real na branch da sprint, mantendo a rota protegida `/orders` como ponto de entrada

## Repository Gap Summary

Comparando o escopo planejado com a implementacao mergeada em `main`, o gap principal foi fechado. O que resta nao e mais ausencia funcional do modulo, e sim trabalho de integracao e higiene fora do escopo imediato:

- validacao manual final de smoke em ambiente integrado, caso se queira registrar evidencias adicionais alem dos testes automatizados
- manter as mudancas de sprint 05 fora de qualquer branch ou PR que se proponha a representar apenas a entrega da sprint 04

## Scope of Sprint 04

O escopo desta sprint e fechar o dominio de pedidos como base operacional para as sprints seguintes:

- contratos REST completos e aderentes a `docs/api-spec.md`
- servico de negocio capaz de criar pedidos com consistencia transacional
- maquina de estados com transicoes estritas e auditoria persistida
- atribuicao manual coerente com disponibilidade operacional dos entregadores
- tela de pedidos funcional no frontend, com controles diferentes para `admin` e `viewer`
- cobertura de testes suficiente para provar regras de lifecycle e preparar a sprint 05

## Sprint Stories

- `[Backend/Orders]` Implementar leitura, detalhe e criacao de pedidos com `totalAmount` calculado, snapshot de `unitPrice` e validacao de disponibilidade de produto.
- `[Backend/Lifecycle]` Implementar `PATCH /api/orders/:id/status` com matriz estrita de transicoes, gravacao de `order_status_events` e controle de `deliveredAt`.
- `[Backend/Assignment]` Implementar `PATCH /api/orders/:id/assign` com regras de pedido `ready`, entregador ativo e indisponibilidade por pedido `delivering`.
- `[Frontend/Orders]` Substituir o placeholder por uma tela operacional de pedidos com filtros, badges, detalhes e acoes contextuais.
- `[Frontend/RBAC]` Garantir que `admin` opere mudancas de status e atribuicao, enquanto `viewer` permanece em modo leitura.
- `[QA]` Cobrir criacao, transicoes validas, transicoes invalidas, atribuicao permitida, atribuicao rejeitada e os estados principais da UI.

## Execution Stages

### Stage 1 - Backend orders read and create

Objetivo: sair da base de schema e seed para uma API real de pedidos, com criacao consistente e leitura completa.

Checklist:

- [x] Modelagem Prisma de `orders`, `order_items` e `order_status_events` criada
- [x] Seed de pedidos e historico de status disponivel
- [x] DTO de listagem com paginacao, status, periodo e ordenacao criado
- [x] Criar DTOs de `create order`, `update order status` e `assign delivery person` com validacao estrita
- [x] Criar repository de pedidos com filtros, ordenacao, joins e serializacao consistente de `Decimal`
- [x] Criar mapper de pedidos para o payload esperado em `docs/api-spec.md`
- [x] Implementar `GET /api/orders` com paginacao, filtro por status, faixa de datas e ordenacao por `createdAt` ou `totalAmount`
- [x] Implementar `GET /api/orders/:id` com retorno do pedido completo, itens e entregador
- [x] Implementar `POST /api/orders` com status inicial `pending`
- [x] Calcular `totalAmount` exclusivamente no backend
- [x] Registrar `unitPrice` de cada item no momento da criacao
- [x] Bloquear criacao quando qualquer produto nao existir ou estiver indisponivel
- [x] Retornar `422 UNAVAILABLE_PRODUCT` com `details` descritivos quando houver item indisponivel
- [x] Retornar `404 ORDER_NOT_FOUND` quando o pedido nao existir
- [x] Aplicar RBAC: leitura para `admin` e `viewer`, escrita apenas para `admin`

### Stage 2 - Backend lifecycle and audit trail

Objetivo: implementar a state machine do dominio sem brechas de transicao e com historico persistido.

Checklist:

- [x] Codificar explicitamente a matriz valida de transicoes:
- [x] `pending -> preparing`
- [x] `pending -> cancelled`
- [x] `preparing -> ready`
- [x] `preparing -> cancelled`
- [x] `ready -> delivering` apenas com `deliveryPersonId`
- [x] `ready -> cancelled`
- [x] `delivering -> delivered`
- [x] Implementar `PATCH /api/orders/:id/status`
- [x] Rejeitar qualquer transicao fora da matriz com `422 INVALID_STATUS_TRANSITION`
- [x] Exigir `deliveryPersonId` antes de `ready -> delivering`
- [x] Preencher `deliveredAt` somente quando o pedido chegar a `delivered`
- [x] Garantir que transicoes para estados diferentes de `delivered` nao preencham `deliveredAt`
- [x] Registrar evento inicial `pending` na criacao do pedido
- [x] Registrar um `order_status_event` a cada transicao valida subsequente
- [x] Garantir consistencia transacional entre update do pedido e criacao do evento de status

### Stage 3 - Backend manual assignment

Objetivo: permitir atribuicao manual sem violar as restricoes operacionais da frota.

Checklist:

- [x] Implementar `PATCH /api/orders/:id/assign`
- [x] Permitir atribuicao apenas quando o pedido estiver em `ready`
- [x] Permitir reatribuicao apenas enquanto o pedido permanecer em `ready`
- [x] Validar existencia do entregador e retornar `404 DELIVERY_PERSON_NOT_FOUND` quando necessario
- [x] Bloquear entregador inativo com `422 DELIVERY_PERSON_INACTIVE`
- [x] Bloquear entregador que ja possua pedido `delivering` com `422 DELIVERY_PERSON_UNAVAILABLE`
- [x] Bloquear atribuicao fora de `ready` com `422 ORDER_ASSIGNMENT_NOT_ALLOWED`
- [x] Retornar pedido atualizado com o entregador atribuido
- [x] Reaproveitar a mesma semantica de disponibilidade que sera consumida pela sprint 05

### Stage 4 - Frontend orders experience

Objetivo: substituir o placeholder por uma tela operacional de pedidos aderente ao contrato da API.

Checklist:

- [x] Rota protegida `/orders` registrada
- [x] Criar `frontend/src/features/orders` com tipos e funcoes de API para listar, detalhar, criar, alterar status e atribuir entregador
- [x] Substituir `frontend/src/pages/orders-page.tsx` por implementacao real
- [x] Implementar carregamento inicial com estado de loading
- [x] Implementar estado de erro e estado vazio
- [x] Implementar filtros por status, periodo e ordenacao
- [x] Implementar listagem com informacoes essenciais: cliente, itens resumidos, total, status, entregador e data
- [x] Exibir badges ou indicadores visuais distintos para cada status
- [x] Implementar painel, drawer ou modal de detalhes do pedido
- [x] Exibir acoes contextuais de acordo com as transicoes validas
- [x] Exibir fluxo manual de atribuicao de entregador para pedidos `ready`
- [x] Atualizar a UI apos atribuicao e mudanca de status sem exigir reload manual
- [x] Tratar erros de negocio com mensagens claras para `INVALID_STATUS_TRANSITION`, `UNAVAILABLE_PRODUCT`, `DELIVERY_PERSON_INACTIVE`, `DELIVERY_PERSON_UNAVAILABLE` e `ORDER_ASSIGNMENT_NOT_ALLOWED`

### Stage 5 - Frontend RBAC and operational guardrails

Objetivo: alinhar a experiencia do frontend com o contrato de autorizacao do backend.

Checklist:

- [x] Exibir o modulo de pedidos para `viewer` em modo leitura
- [x] Ocultar ou desabilitar acoes de escrita para `viewer`
- [x] Exibir acoes de criar pedido, atribuir entregador e mudar status apenas para `admin`
- [x] Garantir que expiracao de sessao continue redirecionando para login durante o uso da tela de pedidos

### Stage 6 - QA and integration proof

Objetivo: sair de base estrutural para sprint comprovadamente entregue.

Checklist:

- [x] Adicionar no minimo 2 testes backend de transicao de status de pedido
- [x] Adicionar testes backend para criacao com `totalAmount` calculado e snapshot de `unitPrice`
- [x] Adicionar testes backend para rejeicao de produto indisponivel
- [x] Adicionar testes backend para atribuicao permitida e atribuicao rejeitada
- [x] Adicionar testes HTTP ou e2e cobrindo `401`, `403`, `404` e `422` relevantes do modulo de pedidos
- [x] Adicionar testes frontend de renderizacao da tela de pedidos
- [x] Adicionar testes frontend de interacao para filtros, mudanca de status ou atribuicao
- [ ] Validar manualmente o fluxo ponta a ponta entre frontend e backend
- [x] Confirmar que a sprint 05 pode assumir pedidos, status e atribuicao manual como base confiavel

## Expected Deliverables

- modulo backend de pedidos com leitura, detalhe, criacao, mudanca de status e atribuicao manual
- persistencia correta de `order_items`, `order_status_events` e `deliveredAt`
- tela real de pedidos no frontend, substituindo o placeholder atual
- aplicacao correta de RBAC para `admin` e `viewer` no modulo de pedidos
- testes backend e frontend cobrindo o lifecycle principal da sprint

## Explicit Non-Goals of Sprint 04

Os itens abaixo dependem desta sprint, mas pertencem principalmente ao sprint 05:

- `POST /api/orders/optimize-assignment`
- tela de sugestao de atribuicao otimizada
- dashboard analitico e endpoints de relatorio
- documentacao final da abordagem algoritmica em `DECISIONS.md`

## Dependencies

- Sprint 03 concluida com produtos e entregadores operacionais
- `docs/api-spec.md`
- `docs/database-schema.md`
- `DECISIONS.md`
- `seed/data.json`

## Acceptance Criteria

Os criterios abaixo ja foram atendidos em `main` e seguem como referencia da entrega da sprint:

- [x] `GET /api/orders` suporta paginacao, filtro por status, faixa de datas e ordenacao conforme contrato
- [x] `GET /api/orders/:id` retorna o pedido completo com itens, entregador e timestamps corretos
- [x] `POST /api/orders` calcula `totalAmount`, registra `unitPrice` e inicia o pedido em `pending`
- [x] produtos indisponiveis sao rejeitados com `422 UNAVAILABLE_PRODUCT`
- [x] apenas as transicoes listadas em `docs/api-spec.md` sao aceitas
- [x] `ready -> delivering` falha sem `deliveryPersonId` atribuido
- [x] `PATCH /api/orders/:id/assign` so funciona para pedidos `ready`
- [x] atribuicao manual respeita entregador ativo e indisponibilidade por pedido `delivering`
- [x] `viewer` consegue visualizar pedidos sem acesso a acoes de escrita
- [x] o frontend substitui o placeholder atual por um fluxo operacional real de pedidos

## Remaining Risk

O risco principal deixou de ser ausencia funcional e passou a ser integracao e separacao de escopo:

- a validacao manual ponta a ponta ainda pode ser registrada, embora a cobertura automatizada ja prove o lifecycle principal
- o checkout local atual tambem contem trabalho em andamento da sprint 05, entao qualquer branch nova para sprint 04 precisa isolar esse escopo antes de abrir PR
