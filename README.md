# Okubo – site + painel Sanity

## Estrutura
- `index.html` – estrutura da página
- `styles.css` – estilos
- `script.js` – comportamento e leitura do Sanity
- `assets/` – fotos e logo
- `studio/` – painel administrador (Sanity)

## 1. Criar o projeto no Sanity
1. Instale o Node.js e rode: `cd studio && npm install && npx sanity login`
2. Crie o projeto em https://www.sanity.io/manage (dataset `production`, acesso público de leitura) e copie o **Project ID**.
3. Troque `SEU_PROJECT_ID` em `studio/sanity.config.js`, `studio/sanity.cli.js` e no topo do `script.js` (`const SANITY`).

## 2. Publicar o painel
`npx sanity deploy` → o Naoki acessa o painel em https://okubo-painel.sanity.studio (login com e-mail/Google).
Convide-o em Manage > Members.

## 3. Liberar o site (CORS)
`npx sanity cors add https://SEU-DOMINIO.com.br` (e `http://localhost:3000` para testes). Sem isso as foto principal do topo 3D não carregam.

## 4. Hospedar o site
Envie os arquivos do site (`index.html`, `styles.css`, `script.js` e a pasta `assets`) para Vercel, Netlify ou Cloudflare Pages. Os dados do Sanity entram na hora; o conteúdo atual fica como reserva se o painel estiver vazio.

## O que ele edita no painel
Informações do site (frase, sobre, contatos, pagamento, foto principal do topo), Pacotes (nome, detalhes, preço, foto, destaque) e Galeria (fotos por sessão).
Dica: crie os 6 pacotes e as fotos da galeria no painel; assim que existir ao menos 1 item, ele substitui a lista padrão.
