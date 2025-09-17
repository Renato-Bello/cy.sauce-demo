import { loginPage } from "../pages/login.page"


Cypress.Commands.add('preencherDadosLogin', (username, password) => {
loginPage.usuario().clear().type(username)
loginPage.senha().clear().type(password)
loginPage.botaoLogin().click()
})

Cypress.Commands.add('clicarRealizarLogin', () => {
loginPage.botaoLogin().click()
})

Cypress.Commands.add('validarLogin', (url) => {
cy.validarUrl(url)
})

Cypress.Commands.add('validarMgsErroLogin', (msgEsperada) => {
  loginPage.msgAlert().should('be.visible').and('contain.text', msgEsperada)
})