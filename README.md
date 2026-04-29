# Ariane Pães e Doces — Site Oficial

Landing page profissional para a Ariane Pães e Doces, construída com **Next.js 14**, **TypeScript** e **Tailwind CSS**.

## Como rodar localmente

```bash
# 1. Instale as dependências
npm install

# 2. Rode em modo desenvolvimento
npm run dev

# 3. Acesse http://localhost:3000
```

## Como fazer deploy na Vercel (grátis)

### Opção 1 — Via GitHub (recomendado)

1. Crie um repositório no [GitHub](https://github.com/new)
2. Faça push do projeto:
   ```bash
   git init
   git add .
   git commit -m "feat: site ariane paes e doces"
   git remote add origin https://github.com/SEU_USUARIO/ariane-paes.git
   git push -u origin main
   ```
3. Acesse [vercel.com](https://vercel.com) → **Add New Project**
4. Importe o repositório do GitHub
5. Clique em **Deploy** — pronto! ✅

### Opção 2 — Via CLI

```bash
# Instale o CLI da Vercel
npm i -g vercel

# Faça o deploy
vercel

# Siga as instruções no terminal
```

## Estrutura do projeto

```
ariane-paes/
├── app/
│   ├── globals.css     # Estilos globais + fontes
│   ├── layout.tsx      # Layout raiz com metadados SEO
│   └── page.tsx        # Página principal (landing page)
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

## Personalizações fáceis

No arquivo `app/page.tsx`, edite as variáveis no topo:
- `phone` — número de telefone
- `address` — endereço completo
- `whatsappUrl` — link do WhatsApp
- `mapsUrl` — link do Google Maps

---

Desenvolvido com ❤️ para a Ariane Pães e Doces.
