

Cypress.Commands.add('acessarHome', () => {
  cy.visit('/')
  cy.url().should('include', '/')
})

Cypress.Commands.add('validarUrl', (urlEsperada) => {
  cy.url().should('eq', urlEsperada)
})

