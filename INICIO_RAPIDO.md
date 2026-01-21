## 🚀 GUIA RÁPIDO DE EXECUÇÃO

### ✅ Sistema Completo Criado!

**Backend:** API REST com Node.js/Express conectada ao MySQL
**Frontend:** React + TypeScript + Tailwind CSS com design responsivo

---

## 📋 PASSOS PARA EXECUTAR LOCALMENTE

### 1️⃣ BACKEND (Necessário primeiro)

```bash
cd backend
```

**IMPORTANTE:** Crie manualmente o arquivo `.env` na pasta `backend` com:
```env
DB_HOST=92.113.38.158
DB_PORT=3306
DB_USER=novo_usuario
DB_PASSWORD=sua_senha
DB_NAME=biblia
PORT=3001
```

Inicie o servidor:
```bash
npm start
```

✅ Backend rodando em: http://localhost:3001

---

### 2️⃣ FRONTEND

Em outro terminal:
```bash
cd frontend
```

**IMPORTANTE:** Crie manualmente o arquivo `.env.local` na pasta `frontend` com:
```env
VITE_API_URL=http://localhost:3001/api
```

Inicie o frontend:
```bash
npm run dev
```

✅ Frontend rodando em: http://localhost:5173 (ou 5174 se 5173 estiver ocupada)

---

## 🌐 DEPLOY GRATUITO

### 📦 BACKEND - Render.com

1. Acesse: https://render.com
2. Crie conta gratuita
3. Clique em "New +" → "Web Service"
4. Conecte seu repositório GitHub
5. Configure:
   - **Name:** biblia-backend
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Environment Variables:**
     ```
     DB_HOST = 92.113.38.158
     DB_PORT = 3306
     DB_USER = novo_usuario
     DB_PASSWORD = sua_senha
     DB_NAME = biblia
     PORT = 3001
     ```
6. Clique em "Create Web Service"
7. **COPIE A URL** gerada (ex: https://biblia-backend.onrender.com)

---

### 🎨 FRONTEND - Vercel

1. Acesse: https://vercel.com
2. Faça login com GitHub
3. Clique em "Add New..." → "Project"
4. Importe seu repositório
5. Configure:
   - **Framework Preset:** Vite
   - **Root Directory:** `frontend`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Environment Variables:**
     ```
     VITE_API_URL = https://SEU-BACKEND.onrender.com/api
     ```
     (Substitua pela URL do Render do passo anterior)
6. Clique em "Deploy"

---

## 🎯 FUNCIONALIDADES IMPLEMENTADAS

✅ **Bíblia Completa:**
- 66 livros (Velho e Novo Testamento)
- 31.105 versículos
- Busca por palavra/frase
- Navegação por livro e capítulo
- Filtro VT/NT

✅ **Cantor Cristão:**
- 581 hinos completos
- Busca por número, título ou letra
- Visualização completa com letra e rodapé

✅ **Interface:**
- Design moderno e bonito
- 100% responsivo (mobile/tablet/desktop)
- Troca fácil entre Bíblia e Cantor
- Busca rápida e intuitiva

---

## 📱 TESTANDO NO CELULAR

Após o deploy no Vercel, você receberá uma URL tipo:
**https://biblia.vercel.app**

Acesse essa URL em qualquer dispositivo!

---

## 🆘 PROBLEMAS COMUNS

**Porta 3001 ocupada:**
```bash
# Windows PowerShell
netstat -ano | Select-String ":3001"
Stop-Process -Id [PID] -Force
```

**Erro de conexão com banco:**
- Verifique se o arquivo `.env` foi criado corretamente
- Confirme as credenciais do banco de dados

**Frontend não conecta ao backend:**
- Verifique se o arquivo `.env.local` foi criado
- Confirme que o backend está rodando
- No deploy, verifique se a URL do Render está correta na variável VITE_API_URL

---

## 📧 PRÓXIMOS PASSOS SUGERIDOS

1. Fazer primeiro deploy e testar
2. Compartilhar com membros da igreja
3. Se funcionar bem, considerar melhorias:
   - Sistema de favoritos
   - Histórico de leitura
   - Modo escuro
   - Compartilhamento de versículos
   - PWA (funcionar offline)

---

**Desenvolvido para a 1ª Igreja Batista do Recife**
