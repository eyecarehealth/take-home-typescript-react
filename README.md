# Eyecare Health - Fullstack Take Home

Slução fullstack para gerenciamento de pedidos e entregas.

---

## Tecnologias

### Backend

- Node.js
- TypeScript
- Express
- TypeORM
- PostgreSQL
- Docker

### Frontend

- React
- TypeScript
- React Hook Form
- TanStack Query
- Recharts
- Axios

---

## Como rodar o projeto

> **Atenção:** Cada módulo do projeto possui seu próprio arquivo `.env`.
> Utilize o arquivo `.env.example` como base para configuração das variáveis de ambiente.

---

### Backend

#### Rodando com Docker

```bash
cd backend
docker-compose up --build
```

---

#### Rodando manualmente

```bash
cd backend
npm install
npm run migration:run
npm run seed
npm run dev
```

---

### Acesso à aplicação

API estará disponível em:

```
http://localhost:{PORT}
```

> Substitua `{PORT}` pela porta definida no seu `.env`.

---

### Documentação da API (Swagger)

Acesse a documentação interativa:

```
http://localhost:{PORT}/docs
```

#### Importante

Verificar banco local se está rodando corretamente antes de aplicar migration e seed.

---

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## Autenticação

A aplicação utiliza autenticação via token JWT.

Para acessar as rotas protegidas, é necessário realizar login e utilizar o token retornado.


### Arquitetura

O projeto foi estruturado com foco em modularidade, escalabilidade e separação de responsabilidades, adotando práticas modernas de organização de código:

- Backend organizado em Modular Layered Architecture, estruturado por funcionalidade (feature-based) e dividido em camadas bem definidas (Controller → Service → Repository)
- Frontend com separação entre apresentação e lógica, utilizando o padrão Component + Container
- Utilização de DTOs e mapeamentos para garantir isolamento entre as camadas e proteger o domínio da aplicação
- Comunicação desacoplada por meio de services e hooks, facilitando reutilização e testabilidade

Essa abordagem permite evolução incremental do sistema, maior facilidade de manutenção e melhor organização para trabalho em equipe.

Para mais detalhes, adicionei no READMEs específicos de cada módulo.

---

## Segurança e Resiliência

A aplicação implementa mecanismos para garantir maior estabilidade e proteção contra abusos:

- **Rate Limiting** no backend para controle de requisições por cliente
  - Previne ataques de força bruta e abuso de endpoints
  - Protege a API contra sobrecarga
  - Configuração centralizada via middleware

- **Autenticação via JWT** com controle de acesso por roles

- **Interceptação global de requisições no frontend (Axios)**
  - Injeção automática de token
  - Tratamento de erros já mapeados antes mesmo de chegar no nível jsx.
  - Expiração de sessão com redirecionamento.

Objetivo: Aproximar a aplicação de um cenário real de produção, garantindo maior confiabilidade e segurança.

---

#### Autenticação

#### Usuários

Viewer

```
{
  "email": "viewer@fastmeals.com",
  "password": "Viewer@123"
}
```

Admin

```
{
  "email": "admin@fastmeals.com",
  "password": "Admin@123"
}
```

---

## Funcionalidades

### Gestão de pedidos

- CRUD completo de pedidos
- Atualização de status com validação de regras de negócio
- Atribuição de entregadores com controle de disponibilidade

---

### Entregadores

- Cadastro e listagem
- Controle de disponibilidade em tempo real

---

### Produtos

- CRUD completo de produtos
- Atualização automática da listagem utilizando **TanStack Query (caches e revalidações)**

---

### Otimização de entregas

- Algoritmo de atribuição utilizando Hungarian Algorithm
- Cálculo de distância baseado em coordenadas geográficas (Haversine)

---

### Dashboard

- Produtos mais vendidos (gráfico de barras)
- Pedidos por status (visualização rápida)
- Atualição com RefetchInterval a cada 45s
- Data da última atualização que muda a cada time (45s)

---

### Experiência do usuário

- Tema claro e escuro
- Feedback visual de erros e ações
- Interface responsiva e organizada

---

## Testes

O backend possui testes automatizados cobrindo:

- Autenticação
- CRUD de produtos
- Regras de pedidos
- Algoritmo de otimização
- Relatórios

---

## Observações

- O projeto foi desenvolvido com foco em arquitetura limpa, organização e boas práticas.
- Algumas melhorias de UI e testes frontend podem ser adicionadas em evoluções futuras.
