export const loginPage ={
    usuario: () => cy.get('[data-test="username"]'),
    senha: () => cy.get('[data-test="password"]'),
    botaoLogin: () => cy.get('[data-test="login-button"]'),
    msgAlert: () => cy.get('.error-message-container')
}
