# Checklist - Prova Final

## ✅ Critérios de Avaliação (Total: 10 pontos)

### ✅ 1. Views funcionando + backend API no Docker (3 pontos)

**Localização:**
- Backend: `docker-compose.yml` + `server.js`
- Frontend Views: `frontend/src/pages/AlunosPage.tsx` e `frontend/src/pages/ProfessoresPage.tsx`

**Como testar:**
```bash
# Terminal 1 - Backend
docker compose up --build

# Terminal 2 - Frontend
cd frontend
npm install
npm run dev
```

Acesse: http://localhost:5173

**Funcionalidades:**
- ✅ CRUD completo de Alunos
- ✅ CRUD completo de Professores
- ✅ Backend rodando em Docker
- ✅ Comunicação frontend-backend funcionando

---

### ✅ 2. Pré-compilador Vite funcionando (2 pontos)

**Localização:**
- Configuração: `frontend/vite.config.ts`
- Package.json: `frontend/package.json`

**Como testar:**
```bash
cd frontend
npm run build
npm run preview
```

**Evidências:**
- ✅ Projeto criado com Vite
- ✅ Build gera arquivos em `frontend/dist/`
- ✅ README explica como fazer build

---

### ✅ 3. Uso de TypeScript no front-end (1 ponto)

**Localização:**
- Todos os arquivos em `frontend/src/` usam `.ts` ou `.tsx`

**Arquivos TypeScript:**
- ✅ `src/types/index.ts` - Definições de tipos
- ✅ `src/hooks/useWebSocket.ts` - Hook customizado
- ✅ `src/services/api.ts` - Serviços de API
- ✅ `src/pages/AlunosPage.tsx` - Página React
- ✅ `src/pages/ProfessoresPage.tsx` - Página React
- ✅ `src/pages/HomePage.tsx` - Página React
- ✅ `src/App.tsx` - Componente principal
- ✅ `src/components/WebSocketStatus.tsx` - Componente

---

### ✅ 4. Uso de React tipado (1 ponto)

**Localização:**
- `frontend/src/pages/` - Componentes React com TypeScript

**Evidências:**
- ✅ Componentes funcionais tipados
- ✅ Props tipadas
- ✅ Estados tipados com `useState<Type>`
- ✅ Hooks tipados
- ✅ Event handlers tipados

**Exemplo:**
```typescript
const [alunos, setAlunos] = useState<Aluno[]>([]);
const handleSubmit = async (e: React.FormEvent) => { ... }
```

---

### ✅ 5. Uso de views EJS (1 ponto)

**Localização:**
- `views/index.ejs` - Página inicial
- `views/alunos.ejs` - Lista de alunos
- `views/professores.ejs` - Lista de professores

**Como testar:**
```bash
docker compose up --build
```

Acesse:
- http://localhost:8080/ (Home EJS)
- http://localhost:8080/alunos (Alunos EJS)
- http://localhost:8080/professores (Professores EJS)

**Configuração no backend:**
- ✅ EJS configurado em `server.js`
- ✅ Views renderizando dados do banco
- ✅ Navegação entre páginas

---

### ✅ 6. WebSocket + custom hook (2 pontos)

**Localização:**
- Custom Hook: `frontend/src/hooks/useWebSocket.ts`
- Implementação Backend: `server.js` (linhas com WebSocketServer)
- Uso no Frontend: `frontend/src/pages/HomePage.tsx`

**Como testar:**
1. Inicie backend e frontend
2. Acesse http://localhost:5173/
3. Observe status "Conectado" em verde
4. Abra console do navegador para ver logs de conexão

**Funcionalidades do Hook:**
- ✅ Gerencia conexão WebSocket
- ✅ Estado `isConnected`
- ✅ Estado `lastMessage`
- ✅ Função `sendMessage`
- ✅ Cleanup automático
- ✅ Tipado com TypeScript

**Código do Hook:**
```typescript
export const useWebSocket = (url: string) => {
  const [isConnected, setIsConnected] = useState(false);
  const [lastMessage, setLastMessage] = useState<WebSocketMessage | null>(null);
  // ... implementação completa
}
```

---

## 📋 Resumo de Arquivos Importantes

### Frontend (React + TypeScript)
```
frontend/
├── src/
│   ├── hooks/
│   │   └── useWebSocket.ts          ← Custom Hook WebSocket
│   ├── pages/
│   │   ├── AlunosPage.tsx           ← CRUD Alunos
│   │   ├── ProfessoresPage.tsx      ← CRUD Professores
│   │   └── HomePage.tsx             ← Demo WebSocket
│   ├── services/
│   │   └── api.ts                   ← Consumo API REST
│   ├── types/
│   │   └── index.ts                 ← Tipos TypeScript
│   └── App.tsx                      ← Rotas
├── vite.config.ts                   ← Configuração Vite
├── package.json                     ← Dependências
└── README.md                        ← Documentação
```

### Backend (Node.js + Express)
```
├── server.js                        ← WebSocket + EJS + API
├── views/
│   ├── index.ejs                    ← View EJS Home
│   ├── alunos.ejs                   ← View EJS Alunos
│   └── professores.ejs              ← View EJS Professores
└── docker-compose.yml               ← Docker
```

---

## 🚀 Comandos Rápidos

### Iniciar Tudo
```bash
# Terminal 1 - Backend
docker compose up --build

# Terminal 2 - Frontend
cd frontend
npm install
npm run dev
```

### Build de Produção
```bash
cd frontend
npm run build
```

### Testar Build
```bash
cd frontend
npm run preview
```

---

## ✅ Todos os Critérios Atendidos

- [x] 3 pontos - Views + Backend Docker
- [x] 2 pontos - Vite funcionando
- [x] 1 ponto - TypeScript
- [x] 1 ponto - React tipado
- [x] 1 ponto - Views EJS
- [x] 2 pontos - WebSocket + Hook

**Total: 10 pontos**
