# Frontend - Sistema de Gerenciamento Escolar

## Objetivo desta Etapa

Esta etapa do projeto consiste na implementação do front-end responsável pela interface do usuário do Sistema de Gerenciamento Escolar. O objetivo é criar views completas de CRUD (Create, Read, Update, Delete) para duas entidades da API desenvolvida no semestre anterior, utilizando React com TypeScript e consumindo a API REST do backend.

## Tecnologias Utilizadas

- **React 18** - Biblioteca para construção de interfaces
- **TypeScript** - Superset JavaScript com tipagem estática
- **Vite** - Build tool e bundler moderno
- **React Router DOM** - Gerenciamento de rotas
- **WebSocket API** - Comunicação em tempo real

## Entidades Escolhidas para CRUD

### 1. Alunos
Gerenciamento completo de alunos com os seguintes campos:
- Nome completo
- Data de nascimento
- ID da turma
- Nome do responsável
- Telefone do responsável
- Email do responsável
- Informações adicionais

### 2. Professores
Gerenciamento completo de professores com os seguintes campos:
- Nome completo
- Email
- Telefone

## Pré-requisitos

- Node.js (versão 18 ou superior)
- npm ou yarn
- Backend da aplicação rodando (Docker)

## Instalação e Execução

### 1. Instalar dependências

```bash
cd frontend
npm install
```

### 2. Executar em modo de desenvolvimento

```bash
npm run dev
```

O frontend estará disponível em: **http://localhost:5173**

### 3. Build para produção

```bash
npm run build
```

Os arquivos otimizados serão gerados na pasta `dist/`.

### 4. Preview do build de produção

```bash
npm run preview
```

## Estrutura do Projeto

```
frontend/
├── src/
│   ├── components/       # Componentes reutilizáveis
│   ├── hooks/           # Custom hooks (incluindo useWebSocket)
│   ├── pages/           # Páginas da aplicação
│   │   ├── HomePage.tsx
│   │   ├── AlunosPage.tsx
│   │   └── ProfessoresPage.tsx
│   ├── services/        # Serviços de API
│   │   └── api.ts
│   ├── types/           # Definições de tipos TypeScript
│   │   └── index.ts
│   ├── App.tsx          # Componente principal
│   └── main.tsx         # Ponto de entrada
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Implementação do WebSocket

### Custom Hook: useWebSocket

Foi criado um custom hook chamado `useWebSocket` localizado em `src/hooks/useWebSocket.ts` que gerencia toda a lógica de conexão WebSocket.

**Funcionalidades do hook:**
- Estabelece conexão automática com o servidor WebSocket
- Gerencia estados de conexão (conectado/desconectado)
- Recebe e processa mensagens do servidor
- Permite envio de mensagens para o servidor
- Cleanup automático ao desmontar o componente

**Exemplo de uso:**

```typescript
import { useWebSocket } from './hooks/useWebSocket';

const { isConnected, lastMessage, sendMessage } = useWebSocket('ws://localhost:8080/ws');

// Verificar status da conexão
console.log(isConnected); // true ou false

// Enviar mensagem
sendMessage({ type: 'update', data: 'Dados atualizados' });

// Acessar última mensagem recebida
console.log(lastMessage);
```

### Integração na Aplicação

O WebSocket está integrado na página inicial (`HomePage.tsx`) onde:
- Exibe o status da conexão em tempo real
- Mostra as mensagens recebidas do servidor
- Demonstra a comunicação bidirecional

## Rotas da API Utilizadas

### Alunos

- **GET** `/api/alunos` - Lista todos os alunos
- **GET** `/api/alunos/:id` - Busca um aluno específico
- **POST** `/api/alunos` - Cria um novo aluno
- **PUT** `/api/alunos/:id` - Atualiza um aluno existente
- **DELETE** `/api/alunos/:id` - Remove um aluno

**Exemplo de requisição POST:**
```json
{
  "nome_completo": "João Silva",
  "data_nascimento": "2010-05-15",
  "id_turma": 1,
  "nome_responsavel": "Maria Silva",
  "telefone_responsavel": "(11) 98765-4321",
  "email_responsavel": "maria@email.com",
  "informacoes_adicionais": "Aluno exemplar"
}
```

### Professores

- **GET** `/api/Professor` - Lista todos os professores
- **GET** `/api/Professor/:id` - Busca um professor específico
- **POST** `/api/Professor` - Cria um novo professor
- **PUT** `/api/Professor/:id` - Atualiza um professor existente
- **DELETE** `/api/Professor/:id` - Remove um professor

**Exemplo de requisição POST:**
```json
{
  "nome_completo": "Carlos Santos",
  "email": "carlos@escola.com",
  "telefone": "(11) 91234-5678"
}
```

## Funcionalidades Implementadas

### ✅ CRUD Completo de Alunos
- Listagem com tabela responsiva
- Formulário de criação
- Edição inline
- Exclusão com confirmação

### ✅ CRUD Completo de Professores
- Listagem com tabela responsiva
- Formulário de criação
- Edição inline
- Exclusão com confirmação

### ✅ WebSocket com Custom Hook
- Conexão automática
- Status em tempo real
- Recebimento de mensagens
- Hook reutilizável

### ✅ TypeScript
- Tipagem completa em todos os componentes
- Interfaces para entidades
- Type safety em requisições API

### ✅ React Router
- Navegação entre páginas
- Menu de navegação
- Rotas tipadas

## Scripts Disponíveis

```json
{
  "dev": "vite",              // Inicia servidor de desenvolvimento
  "build": "tsc && vite build", // Compila TypeScript e gera build
  "preview": "vite preview",   // Preview do build de produção
  "lint": "eslint ."          // Verifica código com ESLint
}
```

## Configuração do Vite

O projeto utiliza Vite como bundler e build tool, configurado em `vite.config.ts`:

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:8080'
    }
  }
})
```

## Observações Importantes

1. **Backend deve estar rodando**: Certifique-se de que o backend está ativo antes de iniciar o frontend
2. **CORS configurado**: O backend foi configurado para aceitar requisições do frontend
3. **WebSocket**: A conexão WebSocket é estabelecida automaticamente ao acessar a página inicial
4. **TypeScript**: Todo o código utiliza TypeScript (.ts e .tsx) com tipagem estrita

## Troubleshooting

### Erro de conexão com API
- Verifique se o backend está rodando em `http://localhost:8080`
- Confirme que o Docker está ativo

### WebSocket não conecta
- Verifique se o servidor WebSocket está ativo em `ws://localhost:8080/ws`
- Confira o console do navegador para mensagens de erro

### Erro ao fazer build
- Execute `npm install` novamente
- Limpe o cache: `rm -rf node_modules package-lock.json && npm install`

## Autor

Desenvolvido como parte do projeto acadêmico da UNIFAAT - 4º Semestre

## Licença

Este projeto é parte de um trabalho acadêmico.
