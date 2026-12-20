# 🍔 Automação de Testes E2E — Hanburgueria (Sistema de Comandas)

[![Testes E2E Cypress](https://github.com)](https://github.com)

Projeto de automação de testes End-to-End (E2E) desenvolvido com **Cypress** para validar os fluxos críticos da aplicação web **Marcos Lanches — Sistema de Comandas**, integrado com pipeline de **CI/CD no GitHub Actions**.

---

## 🧪 Cenários Automatizados

* **TC01 — Login com sucesso:** Validação de autenticação válida do perfil Gerente e redirecionamento para a tela de mesas.
* **TC02 — Login com senha incorreta:** Validação de mensagem de erro e bloqueio de acesso com credenciais inválidas.
* **TC03 — Compra com sucesso com pagamento via Pix:** Fluxo completo de abertura de comanda, seleção de itens e finalização via Pix.
* **TC04 — Realizar logoff com sucesso através do perfil Gerente:** Encerramento de sessão e retorno seguro à tela de login.
* **TC05 — Adicionar um novo empregado de mesa (garçom) com sucesso:** Cadastro dinâmico de novo operador na aba Equipe com geração de utilizador único.

---

## 🛠️ Tecnologias Utilizadas

* [Cypress](https://cypress.io "cypress official website") (Automação E2E)
* [Cypress XPath](https://npmjs.com "cypress-xpath npm") (Seletores customizados)
* [GitHub Actions](https://github.com "github actions") (Integração Contínua - CI)
* JavaScript (ES6+)

---

## 🚀 Como Executar Localmente

1. **Clone o repositório:**
   ```bash
   git clone https://github.com
   cd testes-cypress-hanburgueria
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Execute os testes:**
   * **Modo interativo (Interface gráfica):**
     ```bash
     npx cypress open
     ```
   * **Modo headless (Terminal):**
     ```bash
     npx cypress run
     ```

---

## 👤 Autor

**Jucerly Oliveira dos Santos** — QA Analyst (Testes Manuais e Automação)  
🔗 [Perfil no GitHub](https://github.com "github jucerly-oliveira")
