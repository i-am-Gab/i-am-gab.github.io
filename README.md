# Portfólio pessoal

O portfólio em português abre em `index.html`. O currículo em inglês está em `en/index.html`. As duas páginas usam Bootstrap.

## Rodar localmente

Na pasta `i-am-gab.github.io`, instale as dependências na primeira vez e inicie o servidor do Vite.

```powershell
npm ci
npm run dev
```

Abra [localhost:5173](http://localhost:5173/) para ver o portfólio em português ou [localhost:5173/en/](http://localhost:5173/en/) para ver o currículo em inglês. Se a porta estiver ocupada, use o endereço indicado no terminal. Para encerrar o servidor, pressione Ctrl+C.

O Vite é usado no desenvolvimento local. O Bootstrap e os ícones carregam pela internet.


Coloque os PDFs em `assets/curriculos/` com os nomes `curriculo-pt-br.pdf` e `curriculo-en.pdf`. Cada página ativa o download correspondente quando o arquivo está disponível.

Para publicar na raiz do perfil, use o repositório `i-am-gab.github.io` da conta `i-am-gab` e configure o GitHub Pages para publicar a pasta raiz da branch principal.
