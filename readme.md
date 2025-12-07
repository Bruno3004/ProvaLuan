# Unifaat Projeto - Sistema de Gerenciamento Escolar

## Descrição Breve

### Requisitos

Gostaríamos de solicitar o desenvolvimento de um sistema computacional para otimizar as atividades da escola. Atualmente, toda a gestão é feita manualmente em cadernos, o que dificulta o acompanhamento das informações, especialmente com o crescimento da instituição.

### Objetivo

O objetivo do sistema é modernizar e facilitar o gerenciamento escolar, permitindo um controle mais eficiente de dados acadêmicos, administrativos e operacionais. Com essa solução, será possível organizar registros de alunos e professores, acompanhar o desempenho escolar e melhorar a comunicação interna, tornando os processos mais ágeis e precisos.

### Mais detalhes

Wiki do Projeto

https://github.com/Bruno3004/Sistema-Gerenciamento-Escolar/wiki

### Integrantes

Bruno Pereira dos Santos RA:6324550
Gabriel Santiago de Andrade RA:6324647

## Tecnologias Utilizadas

### Backend

- **JavaScript (Node.js)**
- **Express**
- **Docker**
- **PostgreSQL**
- **Nginx**
- **Sequelize**
- **WebSocket (ws)**
- **EJS**

### Frontend

- **React 18**
- **TypeScript**
- **Vite**
- **React Router DOM**

## Pré-requisitos

- **Docker**
- **Docker Compose**
- **Git**
- **Node.js 18+** (para desenvolvimento do frontend)

## Instalação/Configurar

### Siga os passos abaixo para rodar o projeto via Docker:

1. Clonar o repositório:

   ```sh
   git clone https://github.com/Bruno3004/Sistema-Gerenciamento-Escolar.git
   ```

2. Entrar na pasta do projeto:

   ```sh
   cd Sistema-Gerenciamento-Escolar
   ```

3. Criar o arquivo `.env` na raiz do projeto copiando o .env.example:

   > No windows:

   ```ini
   copy .env.example .env
   ```

   > No linux

   ```ini
   cp .env.example .env
   ```

4. Subir a aplicação com Docker Compose:

   ```sh
   docker compose up --build
   ```

   > ou, dependendo da versão do Docker:
   >
   > - Usuários com versões **mais antigas** ou com Docker Compose instalado separadamente usam:

   ```sh
   docker-compose up --build
   ```

   > - Usuários com **Docker moderno** devem usar:

   ```sh
   docker compose up --build
   ```

Observação: ./Insomnia_Collection.yml pode ser utilizado no insomnia

## Variáveis de Ambiente

```env
PORT=8080
NODE_PORT=3000

POSTGRES_HOST=postgres_host
POSTGRES_PORT=5432
POSTGRES_USER=admin_escola
POSTGRES_PASSWORD=admin_2025
POSTGRES_DB=db_escola
```

## Como Usar

### Backend (API + Views EJS)

O servidor backend estará disponível em: [http://localhost:8080](http://localhost:8080)

- **API REST**: http://localhost:8080/api
- **Documentação Swagger**: http://localhost:8080/docs
- **Views EJS**:
  - Home: http://localhost:8080/
  - Alunos: http://localhost:8080/alunos
  - Professores: http://localhost:8080/professores
- **WebSocket**: ws://localhost:8080/ws

### Frontend (React + TypeScript)

1. Entre na pasta do frontend:

   ```sh
   cd frontend
   ```

2. Instale as dependências:

   ```sh
   npm install
   ```

3. Execute o servidor de desenvolvimento:

   ```sh
   npm run dev
   ```

4. Acesse o frontend em: [http://localhost:5173](http://localhost:5173)

5. Para fazer o build de produção:
   ```sh
   npm run build
   ```

Para mais detalhes sobre o frontend, consulte: [frontend/README.md](frontend/README.md)

## Estrutura do Projeto

```
Sistema-Gerenciamento-Escolar/
├── frontend/              # Aplicação React + TypeScript
│   ├── src/
│   │   ├── components/
│   │   ├── hooks/        # Custom hook useWebSocket
│   │   ├── pages/        # CRUD de Alunos e Professores
│   │   ├── services/     # API services
│   │   └── types/        # TypeScript types
│   └── README.md
├── views/                # Views EJS
│   ├── index.ejs
│   ├── alunos.ejs
│   └── professores.ejs
├── app/                  # Backend
│   ├── Http/Controllers/
│   └── Models/
├── routes/               # Rotas da API
├── config/               # Configurações
└── docker-compose.yml
```

## Funcionalidades Implementadas

### ✅ Backend

- API REST completa para Alunos, Professores, Turmas, Atividades, Pagamentos e Presenças
- WebSocket para comunicação em tempo real (configurado com nginx proxy)
- Views EJS para visualização de dados
- CORS configurado para integração com frontend
- Documentação Swagger
- Rotas da API com prefixo `/api`

### ✅ Frontend (Prova Final)

- CRUD completo de Alunos (React + TypeScript)
- CRUD completo de Professores (React + TypeScript)
- Custom Hook useWebSocket para gerenciamento de WebSocket
- Integração com API REST do backend
- Build com Vite
- Tipagem completa com TypeScript
- Navegação com React Router
- Interface responsiva e tema claro
- Layout adaptativo para diferentes tamanhos de tela

## Entidades do Sistema

1. **Alunos** - Gerenciamento de estudantes
2. **Professores** - Gerenciamento de docentes
3. **Turmas** - Organização de classes
4. **Atividades** - Tarefas e trabalhos
5. **Pagamentos** - Controle financeiro
6. **Presenças** - Registro de frequência
7. **Usuários** - Autenticação e autorização

## Contribuição

Para passo a passo completo acessar a wiki do projeto

1. Faça um Fork do projeto
2. Crie uma Branch para sua Feature (git checkout -b sujestao-melhoria)
3. Commit suas mudanças (git commit -m 'Sujestao de Melhoria')
4. Push para a Branch (git push origin sujestao-melhoria)
5. Abra um Pull Request

## Melhorias Aplicadas (Prova Final)

### ✅ Correções de Infraestrutura

- **WebSocket funcionando no Docker**: Configurado nginx proxy para WebSocket
- **API com prefixo correto**: Todas as rotas em `/api/*`
- **Variáveis de ambiente**: Adicionada `NODE_PORT` no `.env`

### ✅ Interface do Usuário

- **Tema claro**: Fundo branco, texto preto em todas as páginas
- **Layout responsivo**: Adaptação para diferentes tamanhos de tela
- **Tabelas responsivas**: Scroll horizontal para telas pequenas
- **Formulários centralizados**: Melhor organização visual
- **Uso de tela cheia**: Layout otimizado para aproveitar todo o espaço

### ✅ Alternativa sem Docker

```bash
# Se Docker não estiver disponível:
npm install
npm start
# Em outro terminal:
cd frontend
npm install
npm run dev
```
