## Bíblia e Cantor Cristão - 1ª Igreja Batista do Recife

Sistema web moderno para leitura da Bíblia Sagrada e acesso aos hinos do Cantor Cristão.

### 📋 Pré-requisitos

- Node.js 18+ instalado
- Acesso ao banco de dados MySQL (credenciais fornecidas)

### 🚀 Instalação e Execução Local

#### Backend

1. Entre na pasta do backend:
```bash
cd backend
```

2. Instale as dependências:
```bash
npm install
```

3. **IMPORTANTE**: Crie um arquivo `.env` na pasta `backend` com o seguinte conteúdo:
```env
DB_HOST=92.113.38.158
DB_PORT=3306
DB_USER=novo_usuario
DB_PASSWORD=sua_senha
DB_NAME=biblia
PORT=3001
```

4. Inicie o servidor:
```bash
npm start
```

O backend estará rodando em `http://localhost:3001`

#### Frontend

1. Entre na pasta do frontend:
```bash
cd frontend
```

2. Instale as dependências:
```bash
npm install
```

3. **IMPORTANTE**: Crie um arquivo `.env.local` na pasta `frontend` com o seguinte conteúdo:
```env
VITE_API_URL=http://localhost:3001/api
```

4. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

O frontend estará rodando em `http://localhost:5173`

### 🌐 Deploy

#### Backend (Render.com)

1. Crie uma conta em https://render.com
2. Crie um novo "Web Service"
3. Conecte seu repositório GitHub
4. Configure:
   - **Build Command**: `cd backend && npm install`
   - **Start Command**: `cd backend && npm start`
   - **Environment Variables**: Adicione todas as variáveis do arquivo `.env`
5. Clique em "Create Web Service"

#### Frontend (Vercel)

1. Crie uma conta em https://vercel.com
2. Importe o projeto do GitHub
3. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Environment Variables**: 
     - `VITE_API_URL`: URL do seu backend no Render (ex: `https://seu-backend.onrender.com/api`)
4. Clique em "Deploy"

### 🎯 Funcionalidades

- ✅ Leitura completa da Bíblia (66 livros, 31.105 versículos)
- ✅ Busca avançada de versículos por palavra ou frase
- ✅ Navegação por livro e capítulo
- ✅ Filtro por Velho e Novo Testamento
- ✅ Acesso a todos os 581 hinos do Cantor Cristão
- ✅ Busca de hinos por número, título ou letra
- ✅ Troca fácil entre Bíblia e Cantor Cristão
- ✅ Design responsivo (mobile, tablet e desktop)
- ✅ Interface moderna e intuitiva

### 🛠️ Tecnologias Utilizadas

**Backend:**
- Node.js
- Express
- MySQL2
- CORS

**Frontend:**
- React 18
- TypeScript
- Vite
- Tailwind CSS
- Axios

### 📱 Uso

1. Na tela inicial, escolha entre **Bíblia** ou **Cantor Cristão**
2. Use a barra de busca para encontrar versículos ou hinos rapidamente
3. Navegue entre livros, capítulos e hinos de forma intuitiva
4. Troque entre Bíblia e Cantor a qualquer momento usando os botões no topo

### 📄 Licença

MIT
