# Sauce Demo - Cypress E2E Framework

Este repositório apresenta um framework de automação de testes End-to-End (E2E) utilizando Cypress, estruturado com as melhores práticas de mercado para garantir manutenibilidade e escalabilidade.

O objetivo deste projeto é demonstrar a aplicação de padrões de projeto (Page Objects), gerenciamento de dados de teste (Fixtures) e integração contínua (GitHub Actions) em um ambiente de e-commerce simulado.

## Tecnologias Utilizadas

- **Cypress:** Framework principal para automação de testes.
- **JavaScript (ES6+):** Linguagem base para os scripts de teste.
- **Page Object Model (POM):** Padrão de design para separação de preocupações entre elementos da página e lógica de teste.
- **GitHub Actions:** Pipeline de CI/CD para execução automatizada dos testes.

## Estrutura do Projeto

```text
cypress/
├── e2e/           # Especificações de teste (cenários)
├── pages/         # Page Objects (seletores e métodos de ação)
├── support/       # Comandos customizados e configurações de suporte
└── fixtures/      # Massa de dados de teste (JSON)
```

## Como Executar Localmente

### Pré-requisitos
- Node.js instalado (versão 14 ou superior)
- npm ou yarn

### Instalação
1. Clone o repositório.
2. No diretório raiz, instale as dependências:
   ```bash
   npm install
   ```

### Execução dos Testes
- **Modo Headless (Terminal):**
  ```bash
  npx cypress run
  ```
- **Interface do Cypress (Headed):**
  ```bash
  npx cypress open
  ```

## Cenários Cobertos

- **Autenticação:** Validação de login com usuários válidos, bloqueados e tratamento de erros de credenciais.
- **Produtos:** Fluxo de listagem, ordenação por preço/nome e adição ao carrinho.
- **Checkout:** Fluxo completo de compra, desde a seleção do produto até a confirmação do pedido.

## Integração Contínua (CI)

O projeto está configurado com o GitHub Actions, rodando automaticamente todos os testes a cada `push` ou `pull request` na branch principal.

---
**QA Engineer:** [Luan Tolosa](https://github.com/LuanLgn)
