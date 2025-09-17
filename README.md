# cy.saucedemo (Cypress E2E)

Automação E2E do site **[Sauce Demo](https://www.saucedemo.com/)** com **Cypress** utilizando **Page Objects**, **Fixtures** e **Custom Commands**.

> Projeto didático para prática de testes end‑to‑end.

---

## ✅ Escopo dos testes

- **Login**
  - Sucesso
  - Usuário em branco
  - Usuário inválido
  - Senha em branco
  - Senha inválida

- **Ordenação (inventory)**
  - Nome **A → Z** e **Z → A**
  - Preço **low → high** e **high → low**

- **Carrinho**
  - Adicionar **todos** os produtos
  - Remover **todos** os produtos

- **Logout**
  - Realizado com sucesso

---

## 🗂️ Estrutura do projeto

```
cypress/
  e2e/
    cart.cy.js
    login.cy.js
    logout.cy.js
    ordenacao.cy.js
  fixtures/
    login.json                 
  pages/
    home.page.js
    login.page.js
    menu.page.js
  support/
    e2e.js
    commands/
      cart.commands.js         
      common.commands.js       
      home.commands.js         
      login.commands.js        
cypress.config.js
package.json
yarn.lock
```

## 🧩 Principais **Custom Commands**

(arquivos em `cypress/support/commands/`)

- **Comuns**
  - `acessarHome()`
  - `validarUrl(urlEsperada)`

- **Login**
  - `preencherDadosLogin(username, password)`
  - `clicarRealizarLogin()`
  - `validarLogin(url)`
  - `validarMsgErroLogin(msgEsperada)`

- **Home / Ordenação**
  - `validarOrdenacaoPorNome(selectorItem, ordem = 'crescente' | 'decrescente')`
  - `validarOrdenacaoPorPreco(selectorItem, ordem = 'crescente' | 'decrescente')`

- **Carrinho**
  - `adicionarTodosOsProdutosNoCarrinho()`
  - `removerTodosOsProdutosDoCarrinho()`

- **Sessão**
  - `realizarLogout()`

---

## 🔧 Requisitos

- **Node.js** 18+  
- **npm** ou **Yarn** (o projeto possui `yarn.lock`, então o padrão é Yarn)  
- **Cypress** 13+

---

## ⚙️ Configuração

Defina o `baseUrl` no `cypress.config.js` (se ainda não estiver):

```js
const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://www.saucedemo.com',
    viewportWidth: 1280,
    viewportHeight: 800,
  },
})
```

Credenciais usadas nos testes (arquivo `cypress/fixtures/login.json`):

```json
{
  "dadosLogin": {
    "name": "Sauce Demo",
    "username": "standard_user",
    "password": "secret_sauce"
  }
}
```

---

## 🚀 Instalação

Com **Yarn** (recomendado):
```bash
yarn
```

Com **npm**:
```bash
npm install
```

---

## ▶️ Execução

**UI interativa:**
```bash
yarn cypress open
# ou
npx cypress open
```

**Headless (terminal/CI):**
```bash
yarn cypress run
# ou
npx cypress run
```

Sugestão de scripts em `package.json`:
```json
{
  "scripts": {
    "test:ui": "cypress open",
    "test:run": "cypress run"
  }
}
```

---

## 🧪 Exemplos rápidos (dos specs)

**Login com sucesso**
```js
beforeEach(() => {
  cy.acessarHome()
})

it('login realizado com sucesso', () => {
  const usuario = loginData.dadosLogin
  cy.preencherDadosLogin(usuario.username, usuario.password)
  cy.validarLogin('https://www.saucedemo.com/inventory.html')
})
```

**Ordenação por nome A→Z**
```js
cy.get('.product_sort_container').select('Name (A to Z)')
cy.validarOrdenacaoPorNome('.inventory_item_name', 'crescente')
```

**Adicionar todos os produtos ao carrinho**
```js
cy.adicionarTodosOsProdutosNoCarrinho()
```

**Remover todos os produtos do carrinho**
```js
cy.removerTodosOsProdutosDoCarrinho()
```

**Logout**
```js
cy.realizarLogout()
```

---

## 🧱 Page Objects

- `login.page.js` – campos usuário/senha, botão de login, alerta.  
- `home.page.js` – lista de produtos, badge do carrinho, elementos da inventory.  
- `menu.page.js` – botão de menu/hambúrguer e link **Logout** (`#logout_sidebar_link`).

> Dica: o botão de menu do SauceDemo possui o **id `#react-burger-menu-btn`** (fallback: `.bm-burger-button`).

---

## 📦 Boas práticas aplicadas

- **Page Object Model** para desacoplar seletores e facilitar manutenção.  
- **Custom Commands** para ações reutilizáveis (login, ordenação, carrinho, logout).  
- **Fixtures** para dados de teste.  
- **Asserções** claras após cada ação (URL, badge do carrinho, inexistência de itens).

---

## 🛠️ Dicas úteis

- Se um clique for bloqueado por overlay/scroll:
  ```js
  cy.get(selector).scrollIntoView().should('be.visible').click()
  ```

- Prefira seletores estáveis como `data-test`:
  ```css
  [data-test^="add-to-cart"]
  [data-test^="remove"]
  ```

---

## 🧰 Integração Contínua (GitHub Actions – opcional)

```yaml
name: e2e
on: [push, pull_request]

jobs:
  cypress:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 18
      - run: yarn --frozen-lockfile
      - run: yarn cypress run
        env:
          CYPRESS_BASE_URL: https://www.saucedemo.com
```

---

## 📄 Licença

Projeto educacional para fins de estudo/demonstração de automação E2E com Cypress.
