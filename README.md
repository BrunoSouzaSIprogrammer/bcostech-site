# BCOS TECH — Site Institucional

Site estático de apresentação da **BCOS TECH**, reunindo nossa essência, equipe, projetos, experimentos de tecnologia e canais de contato.

- **Endereço em produção:** https://bcostech.bcoscomercial.store

## Estrutura do projeto

- `index.html` — Página inicial
- `essencia.html` — Nossa essência e propósito
- `contato.html` — Página de contato comercial (compra e suporte)
- `assets/` — Estilos (`style.css`), scripts (`config.js`, `contato.js`, `site.js`, `demo.js`, etc.) e imagens da marca e equipe
- `equipe/` — Perfis dos integrantes da equipe
- `projetos/` — Projetos e conceitos do ecossistema BCOS
- `tecnologias/` — Demonstrações interativas e stack tecnológica
- `.htaccess` — Regras de segurança para Hostinger (bloqueia acesso HTTP a `.git`, `README.md`, `.zip` e scripts)

## Fluxo de Deploy Automático

1. Edições de contatos, textos e rotas são feitas localmente pelo **BCOS Editor** (servido apenas em `127.0.0.1` pelo launcher local `_editor_local/Abrir-Editor-BCOS.cmd`, fora do controle de versão).
2. Ao publicar pelo Editor, o servidor local atualiza `assets/config.js`, cria o commit e envia para a branch `main` deste repositório via SSH.
3. O **Webhook do GitHub** aciona o **Hostinger Git**, atualizando automaticamente `https://bcostech.bcoscomercial.store`.
