# Frontend

Aplicação React para gerenciamento de pedidos, entregas e visualização de métricas.

---

## Tecnologias

* React
* TypeScript
* Material UI
* TanStack Query
* Recharts

---

## Como rodar

```bash
npm install
npm run dev
```

---

## Autenticação

* Login com token JWT
* Interceptors para envio automático do token
* Tratamento global de erros

---

## Arquitetura

Separação em camadas:

```
Component (UI)
Container (lógica)
Hooks (react-query)
Services (API)
Types (tipagem)
```
#### Princípios:

- Separação entre UI e lógica com o padrão Component + Container, facilitando manutenção e testes

- Hooks customizados para encapsular regras de negócio e integração com dados (via TanStack Query)

- Services desacoplados para centralizar chamadas HTTP e evitar dependência direta da camada de UI

- Context API para gerenciamento de estado global (ex: autenticação, sessão)

- Tipagem forte com TypeScript, garantindo maior segurança e previsibilidade

---

## Funcionalidades

* Login
* Listagem de pedidos
* CRUD de produtos
* Listagem de entregadores
* Atribuição de entregadores
* Otimização de entregas
* Dashboard

---

## Dashboard

* Produtos mais vendidos (gráfico de barras)
* Pedidos por status (cards)

---

## UI

* Tema claro/escuro
* Feedback de erro com toast
* Componentes reutilizáveis

---

## Observações

* Foco em organização e integração com backend
* Uso de TanStack Query para cache e sincronização
* Algumas melhorias de UX e testes podem ser evoluídas
