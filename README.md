# Portfólio pessoal

O portfólio em português abre em `index.html`. O currículo em inglês está em `en/index.html`. As duas páginas usam Bootstrap.

## Rodar localmente

Em um terminal, abra a pasta do repositório `i-am-gab.github.io` (a que contém `index.html`) e inicie o servidor do Python 3.

```powershell
python -m http.server 8000
```

Abra [localhost:8000](http://localhost:8000/) para ver o portfólio em português ou [localhost:8000/en/](http://localhost:8000/en/) para ver o currículo em inglês.

O site é estático. O Bootstrap e os ícones carregam pela internet. Use o endereço local para testar os botões de download, que consultam os PDFs por HTTP. Para encerrar o servidor, pressione Ctrl+C no terminal.

Coloque os PDFs em `assets/curriculos/` com os nomes `curriculo-pt-br.pdf` e `curriculo-en.pdf`. Cada página ativa o download correspondente quando o arquivo está disponível.

Para publicar na raiz do perfil, use o repositório `i-am-gab.github.io` da conta `i-am-gab` e configure o GitHub Pages para publicar a pasta raiz da branch principal.
