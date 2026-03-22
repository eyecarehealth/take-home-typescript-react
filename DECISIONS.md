# Decisões técnicas

Decisões tomadas durante o desenvolvimento do projeto, com foco em **organização, escalabilidade e boas práticas de engenharia**.

---

## Arquitetura Backend

Foi adotado o padrão de **Modular Layered Architecture**, combinando organização por funcionalidade (*feature-based*) com separação em camadas:

Controller → Service → Repository → Database

### Motivos:

- Separação clara de responsabilidades  
- Organização por domínio (modules)  
- Baixo acoplamento entre features  
- Facilidade de manutenção e evolução incremental  
- Melhor testabilidade (services desacoplados)

---

## Arquitetura Frontend

Estrutura baseada em separação de responsabilidades entre UI, lógica e dados:

Component (UI)
Container (lógica)
Hooks (data fetching)
Services (API)
Context (estado global)
Types (tipagem)


### Motivos:

- Separação entre apresentação e lógica (**Component + Container**)  
- Reutilização de código com hooks customizados  
- Organização escalável  
- Facilidade de testes e manutenção  

---

## Gerenciamento de Dados (TanStack Query)

Utilizado para:

- Cache automático  
- Sincronização com o servidor  
- Controle de estados (*loading*, *error*, *success*)  
- Refetch automático (ex: dashboard)

### Motivo:

- Redução de complexidade no gerenciamento de estado  
- Melhor experiência do usuário com dados sempre atualizados  

---

## Formulários

Utilizado **React Hook Form** para gerenciamento de formulários.
Campos de formulários sendo controlados diretamnte pelo contexto do hook form.

### Motivos:

- Alta performance (menos re-renderizações)  
- Validações simples e escaláveis  
- Melhor experiência do usuário  

---

## Comunicação com API

Centralizada em **services** utilizando **Axios**.

### Decisões:

- Uso de **interceptors** para:
  - Injeção automática do token JWT  
  - Tratamento global de erros  
  - Padronização de respostas  

### Motivo:

- Redução de duplicação de código  
- Consistência na comunicação com o backend  
- Facilidade de manutenção  

---

## Autenticação e Autorização

- Autenticação via **JWT**
- Controle de acesso baseado em **roles (ADMIN / VIEWER)**

### Motivo:

- Simples, eficiente e amplamente utilizado  
- Separação clara de permissões  

---

## Segurança e Resiliência

Implementações voltadas para cenários mais próximos de produção:

- **Rate Limiting** no backend
  - Controle de requisições por cliente/IP  
  - Prevenção de abuso e ataques de força bruta  
  - Proteção contra sobrecarga  

- Tratamento global de erros (backend e frontend)

### Motivo:

- Aumentar a confiabilidade da aplicação  
- Evitar comportamentos inesperados sob carga ou uso indevido  

---

## Algoritmo de Otimização

Foi utilizado o **Algoritmo Húngaro** para atribuição de pedidos a entregadores.

### Motivo:

- Minimizar o custo total (distância)  
- Resolver de forma eficiente um problema clássico de matching  

---

## Cálculo de Distância

Utilizado o famoso algoritmo de **Haversine**.

### Motivo:

- Calcular distâncias reais entre coordenadas geográficas. 
- Quantidade considerável de bibliotecas e artigos explicando o método.

---

## Dashboard

Escolha por visualizações simples e objetivas:

- Gráfico de barras para produtos mais vendidos  
- Cards para status dos pedidos  

### Motivo:

- Melhor legibilidade  
- Evitar poluição visual  
- Foco na informação essencial  

---

## Trade-offs

- Testes no frontend não foram implementados devido ao tempo  
- Algumas melhorias de UX (filtros, refinamentos visuais) ficaram para evolução futura  
- Estrutura de containers pode ser simplificada em aplicações menores  

---

## Evoluções futuras

- Implementação de testes no frontend
- Filtros na listagem de pedidos
- Melhorias de UX no dashboard
- Possível adoção de mensageria para processamento assíncrono

---

## Considerações finais

O foco do projeto foi:

- Organização e clareza de código  
- Separação de responsabilidades  
- Boas práticas de arquitetura  
- Regras de negócio bem definidas  
- Preparação para cenários reais (segurança, escalabilidade e manutenção)