# Instruções de Execução - Prova Final

## Passo a Passo Completo

### 1. Iniciar o Backend (Docker)

```bash
# Na raiz do projeto
docker compose up --build
```

Aguarde até que o backend esteja completamente inicializado. Você verá mensagens indicando:
- Servidor rodando em http://localhost:8080
- WebSocket disponível em ws://localhost:8080/ws

### 2. Verificar Backend

Acesse no navegador:
- **API**: http://localhost:8080/api
- **Swagger**: http://localhost:8080/docs
- **Views EJS**: http://localhost:8080/

### 3. Iniciar o Frontend

Em um novo terminal:

```bash
cd frontend
npm install
npm run dev
```

O frontend estará disponível em: **http://localhost:5173**

### 4. Testar as Funcionalidades

#### CRUD de Alunos
1. Acesse http://localhost:5173/alunos
2. Preencha o formulário e clique em "Criar"
3. Edite um aluno clicando em "Editar"
4. Exclua um aluno clicando em "Excluir"

#### CRUD de Professores
1. Acesse http://localhost:5173/professores
2. Preencha o formulário e clique em "Criar"
3. Edite um professor clicando em "Editar"
4. Exclua um professor clicando em "Excluir"

#### WebSocket
1. Acesse http://localhost:5173/
2. Observe o status da conexão WebSocket
3. O status deve mostrar "Conectado" em verde

### 5. Build de Produção

```bash
cd frontend
npm run build
```

Os arquivos otimizados estarão em `frontend/dist/`

Para testar o build:

```bash
npm run preview
```

## Verificação dos Critérios

### ✅ 1. Views funcionando + backend API no Docker (3 pontos)
- Backend rodando em Docker
- Frontend consumindo API
- CRUD completo de Alunos e Professores

### ✅ 2. Pré-compilador Vite (2 pontos)
- Projeto configurado com Vite
- Build funcional com `npm run build`

### ✅ 3. TypeScript no front-end (1 ponto)
- Todos os arquivos em .ts e .tsx
- Tipagem completa

### ✅ 4. React tipado (1 ponto)
- Componentes React com TypeScript
- Hooks tipados

### ✅ 5. Views EJS (1 ponto)
- Views em /views/alunos.ejs
- Views em /views/professores.ejs
- Views em /views/index.ejs

### ✅ 6. WebSocket + custom hook (2 pontos)
- WebSocket funcional
- Custom hook useWebSocket em /frontend/src/hooks/useWebSocket.ts

## Troubleshooting

### Backend não inicia
```bash
docker compose down
docker compose up --build
```

### Frontend não conecta na API
Verifique se o backend está rodando em http://localhost:8080

### WebSocket não conecta
- Verifique se o Docker está rodando completamente
- O nginx deve estar configurado para proxy WebSocket
- Console do backend deve mostrar WebSocket disponível

### Docker não está instalado
```bash
# Alternativa sem Docker:
npm install
npm start
# Em outro terminal:
cd frontend
npm install
npm run dev
```

### Erro ao instalar dependências
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

## Correções Aplicadas

### ✅ WebSocket funcionando no Docker
- Configurado nginx proxy para WebSocket
- Rota `/ws` redirecionada corretamente

### ✅ API com prefixo correto
- Todas as rotas da API agora em `/api/*`
- Frontend configurado para usar URLs corretas

### ✅ Interface responsiva
- Layout adaptável para diferentes tamanhos de tela
- Tabelas com scroll horizontal
- Formulários centralizados
- Tema claro (fundo branco, texto preto)
