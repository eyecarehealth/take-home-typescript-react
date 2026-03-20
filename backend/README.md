# Eyecare Health

API REST desenvolvida em **Node.js com TypeScript** para gerenciamento de pedidos, entregas e relatórios, com foco em **organização, escalabilidade e regras de negócio bem definidas**.

---

## Tecnologias

* Node.js
* TypeScript
* Express
* TypeORM
* PostgreSQL
* Docker
* Jest (testes automatizados)

---

## Como rodar

```bash
docker-compose up --build
```

---

## Seed

```bash
npx prisma db seed
```

---

## Autenticação

* Autenticação via **JWT**
* Middleware de autorização baseado em **roles** (*ADMIN*, *VIEWER*)

---

## Arquitetura

O backend segue o padrão de **Modular Layered Architecture**, combinando organização por funcionalidade (*feature-based*) com separação em camadas:

```
Controller → Service → Repository → Database
```

### Princípios:

* Separação clara de responsabilidades entre camadas
* Isolamento de domínio com uso de **DTOs e mapeamentos**
* Organização por módulos (**modules/**), facilitando escalabilidade
* Baixo acoplamento entre features

Buscando por **manutenibilidade**, **testabilidade** e permitir evolução incremental do sistema.

---

## Funcionalidades

### Pedidos

* CRUD completo
* Atualização de status com validação de regras de negócio
* Atribuição de entregadores

### Entregadores

* CRUD completo

### Produtos

* CRUD completo

### Otimização

* Uso do **Algoritmo Húngaro** para distribuição eficiente de entregas

### Relatórios

* Receita por período
* Pedidos por status
* Produtos mais vendidos
* Tempo médio de entrega

---

## Testes

A aplicação conta com testes automatizados utilizando **Jest**, cobrindo:

* Fluxos de autenticação (token válido e inválido)
* Operações de CRUD
* Regras de negócio de pedidos
* Algoritmo de otimização
* Geração de relatórios

Para rodar:
```bash
npm test
```

---

## Estrutura

```bash
src/
  config/
  infrastructure/
  middlewares/
  modules/
  routes/
  shared/
  tests/
  app.ts
  server.ts
  swagger.ts
```

---

## Observações

* Forte atenção nas regras de negócio e organização de código
* Uso consistente de DTOs e validações
* Tratamento centralizado de erros
* Estrutura preparada para crescimento e modularização futura
