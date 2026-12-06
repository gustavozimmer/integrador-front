# Integrador Front

Frontend do sistema **Integrador** — uma aplicação de monitoramento e gestão de sensores, equipamentos e leituras IoT, construída com **React 19 + Vite**.

---

## 🚀 Visão Geral

Este é o painel administrativo para gerenciar uma rede de sensores e dispositivos IoT. O sistema oferece autenticação JWT, controle de acesso baseado em roles (ADMIN/USER), e CRUD completo para todas as entidades do domínio.

---

## 🛠 Stack Tecnológica

| Categoria | Tecnologia |
|-----------|------------|
| **Framework** | React 19 |
| **Build Tool** | Vite 8 |
| **Roteamento** | React Router DOM 7 |
| **Estilização** | CSS Modules / CSS puro |
| **Linting** | ESLint 10 + React Hooks + React Refresh |
| **API** | Fetch nativo com interceptação de token |

---

## 📁 Estrutura do Projeto

```
src/
├── components/
│   ├── layout/
│   │   ├── MainLayout.jsx      # Layout principal com sidebar/header
│   │   └── MainLayout.css
│   └── ui/                     # Componentes reutilizáveis
│       ├── Button.jsx/.css
│       ├── Input.jsx/.css
│       ├── Select.jsx
│       ├── Modal.jsx/.css
│       ├── DataTable.jsx/.css
│       ├── PageHeader.jsx/.css
│       ├── Badge.jsx
│       └── CrudPage.jsx/.css   # Página base para CRUDs
├── context/
│   └── AuthContext.jsx         # Contexto de autenticação (JWT + refresh)
├── pages/
│   ├── Login.jsx/.css          # Página de login
│   ├── Dashboard.jsx/.css      # Dashboard principal
│   ├── UserProfilePage.jsx/.css
│   ├── usuarios/
│   │   ├── UsuariosPage.jsx    # Gestão de usuários (ADMIN)
│   │   └── UserFormModal.jsx/.css
│   ├── locais/
│   │   └── LocaisPage.jsx      # Gestão de locais (ADMIN)
│   ├── sensores/
│   │   └── SensoresPage.jsx
│   ├── leituras/
│   │   └── LeiturasPage.jsx
│   ├── manutencoes/
│   │   └── ManutencoesPage.jsx
│   ├── microcontroladores/
│   │   └── MicrocontroladoresPage.jsx  (ADMIN)
│   ├── modelos-equipamentos/
│   │   └── ModelosEquipamentosPage.jsx (ADMIN)
│   ├── modelos-sensores/
│   │   └── ModelosSensoresPage.jsx     (ADMIN)
│   └── auditoria/
│       └── AuditoriaPage.jsx   (ADMIN)
├── services/
│   └── api.js                  # Cliente HTTP + gerenciamento de tokens
├── App.jsx                     # Rotas + guards de autenticação
├── main.jsx                    # Entry point
├── index.css                   # Estilos globais
└── App.css
```

---

## 🔐 Autenticação e Autorização

### Fluxo de Login
1. Usuário envia `username` + `password` → `POST /api/auth/login/`
2. Backend retorna `access_token` (JWT, 15-30min) + `refresh_token` (longo prazo)
3. Tokens salvos no `localStorage`
4. `AuthContext` decodifica o JWT para obter `user_id` e busca dados completos do usuário

### Refresh Automático
- Interceptador em `api.js` detecta `401`
- Tenta renovar via `POST /api/auth/refresh/` com o `refresh_token`
- Se falhar → limpa tokens + redireciona para `/login`

### Roles
| Role | Acesso |
|------|--------|
| **ADMIN** | Todas as rotas + gestão de usuários, locais, modelos, microcontroladores, auditoria |
| **USER**  | Dashboard, Sensores, Leituras, Manutenções, Perfil |

### Rotas Protegidas
```jsx
<ProtectedRoute requiredRole="ADMIN">  // Apenas admins
<ProtectedRoute>                       // Qualquer usuário logado
<PublicRoute>                          // Apenas não logados (login)
```

---

## 🌐 API Endpoints (via `src/services/api.js`)

| Módulo | Endpoints |
|--------|-----------|
| **Auth** | `login`, `verifyToken` |
| **Usuários** | `listUsers`, `getUser`, `createUser`, `updateUser`, `deleteUser` |
| **Locais** | `listLocais`, `getLocal`, `createLocal`, `updateLocal`, `deleteLocal` |
| **Modelos Equipamento** | CRUD completo |
| **Microcontroladores** | CRUD completo |
| **Modelos Sensor** | CRUD completo |
| **Sensores** | CRUD + `getSensorResumo` |
| **Leituras** | CRUD completo |
| **Manutenções** | CRUD completo |
| **Auditoria** | `listAuditoria` (somente leitura) |

Todos os endpoints de listagem suportam query params para paginação/filtro via `URLSearchParams`.

---

## 🧩 Componentes UI Principais

| Componente | Descrição |
|------------|-----------|
| **Button** | Variantes: `primary`, `secondary`, `danger`, `ghost`; estados de loading/disabled |
| **Input** | Label, erro, helper text, ícone opcional |
| **Select** | Wrapper nativo com estilo consistente |
| **Modal** | Portal, overlay, fechar no ESC/click fora, `size` (sm/md/lg/xl) |
| **DataTable** | Ordenação, paginação, seleção de linhas, loading/empty states |
| **CrudPage** | Página base: toolbar + DataTable + modal de create/edit/delete |
| **PageHeader** | Título + breadcrumb + actions |
| **Badge** | Status tags com cores semânticas |

---

## ▶️ Como Rodar

```bash
# Instalar dependências
npm install

# Desenvolvimento (HMR)
npm run dev

# Build de produção
npm run build

# Preview do build
npm run preview

# Lint
npm run lint
```

### Variáveis de Ambiente
Crie `.env` na raiz se precisar sobrescrever a base da API:
```env
VITE_API_BASE=/api
```
> Atualmente usa `/api` (proxy do Vite ou mesmo domínio). Configure `server.proxy` no `vite.config.js` se o backend estiver em outra porta.

---

## 📦 Scripts Disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Inicia servidor de dev (porta 5173) |
| `npm run build` | Gera build otimizado em `dist/` |
| `npm run preview` | Serve `dist/` localmente |
| `npm run lint` | Executa ESLint no projeto |

---

## 🎨 Convenções de Código

- **Componentes**: PascalCase (`UserProfilePage.jsx`)
- **Hooks/Utils**: camelCase (`useAuth`, `api.js`)
- **Estilos**: CSS Modules ou arquivos `.css` colocalizados
- **Rotas**: Kebab-case (`/modelos-equipamentos`)
- **Estado**: React hooks nativos (`useState`, `useEffect`, `useCallback`)
- **Contexto**: `AuthContext` para auth global; evitar contextos desnecessários

---

## 🔧 Extensibilidade

### Adicionar Nova Página CRUD
1. Crie `src/pages/novo-modulo/NovoModuloPage.jsx` estendendo `CrudPage`
2. Adicione métodos no `api.js` (`listNovoModulo`, `createNovoModulo`, etc.)
3. Registre rota em `App.jsx` (com `ProtectedRoute` + role se necessário)
4. Adicione link no `MainLayout.jsx` (sidebar)

### Adicionar Campo no Formulário
Edite `UserFormModal.jsx` (ou o modal correspondente) e o `CrudPage` usa `fields` prop para renderizar dinamicamente.

---

## 📝 Licença

Projeto interno — Integrador IoT.