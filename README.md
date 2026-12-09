# Frameworks Front-end — Guia de estudos

Material gratuito de revisão para a avaliação de Frameworks Front-end.

## Abrir o material

**Site publicado:** https://julio-cezar-s.github.io/n3elemar/

O projeto é um site estático: para estudar, basta abrir o endereço acima. Não é necessário instalar dependências nem fazer login.

## Estrutura do projeto

- `index.html`: conteúdo e estrutura das seções de estudo.
- `css/`: estilos separados em arquivos base, responsivos, componentes e páginas.
- `js/`: navegação, fundamentos, laboratório, React Router, RLS, formulários, questões e quiz.
- `tests/smoke.cjs`: testes funcionais automatizados com Playwright.
- `.github/workflows/testes-funcionais.yml`: executa os testes no GitHub Actions a cada alteração na branch `main`.

## Conteúdo

1. Fundamentos de API e HTTP.
2. Requisições, métodos HTTP e códigos de status.
3. JSON e validação.
4. Laboratório simulado de requisições GET, POST, PUT, PATCH e DELETE.
5. React, JSX, hooks e consumo de APIs.
6. React Router, parâmetros, rotas aninhadas e navegação.
7. Supabase Auth, sessões, JWT, PKCE, passkeys, MFA e RLS.
8. React Hook Form, Zod e validação.
9. Revisão comentada com 6 questões objetivas e 6 discursivas.
10. Quiz interativo com 33 perguntas.

## Observação sobre a prova

As 12 questões comentadas são um roteiro de preparação baseado nos materiais de estudo e na prova anterior compartilhada. As respostas são modelos de estudo, não um gabarito oficial da instituição. O quiz de 33 perguntas é um exercício complementar e não deve ser confundido com a quantidade de questões da prova.

## Testes

Para executar os testes localmente, use Node.js 22 ou compatível:

```bash
npm install
npx playwright install chromium
npm test
```

O fluxo do GitHub Actions instala as dependências e o Chromium e executa os testes automaticamente. A suíte verifica navegação, laboratório, simuladores, formulários, revisão, as 33 perguntas do quiz, erros JavaScript e largura em diferentes tamanhos de tela.

## Segurança

Não coloque senhas, tokens privados ou chaves secretas neste repositório. A chave `service_role` do Supabase nunca deve ser exposta no navegador.
