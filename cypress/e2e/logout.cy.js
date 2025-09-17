import loginData from '../fixtures/login.json'

describe('login', () => {
  beforeEach(() => {
    cy.acessarHome()
    const usuario = loginData.dadosLogin
    cy.preencherDadosLogin(usuario.username, usuario.password)
  })

  it('logout realizado com sucesso', () => {
    cy.realizarLogout()
  })
})