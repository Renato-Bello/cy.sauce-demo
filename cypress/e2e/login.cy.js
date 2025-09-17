import loginData from '../fixtures/login.json'
import { loginPage } from '../support/pages/login.page'

describe('login', () => {
  beforeEach(() => {
    cy.acessarHome()
  })

  it('login realizado com sucesso', () => {
    const usuario = loginData.dadosLogin
    cy.preencherDadosLogin(usuario.username, usuario.password)
    cy.validarLogin('https://www.saucedemo.com/inventory.html')
  })

  it('login não realizado quando campo usuário estiver em branco', () => {
    loginPage.senha().clear().type('secret_sauce')
    cy.clicarRealizarLogin()
    cy.validarMgsErroLogin('Epic sadface: Username is required')
  })

  it('login não realizado quando campo usuário estiver incorreto', () => {
    const usuario = { ...loginData.dadosLogin, username: 'standarduser' }
    cy.preencherDadosLogin(usuario.username, usuario.password)
    cy.validarMgsErroLogin('Epic sadface: Username and password do not match any user in this service')
  })

  it('login não realizado quando campo senha estiver em branco', () => {
    loginPage.usuario().clear().type('standard_user')
    cy.clicarRealizarLogin()
    cy.validarMgsErroLogin('Epic sadface: Password is required')
  })

  it('login não realizado quando campo senha estiver incorreto', () => {
    const usuario = { ...loginData.dadosLogin, password: 'standarduser' }
    cy.preencherDadosLogin(usuario.username, usuario.password)
    cy.validarMgsErroLogin('Epic sadface: Username and password do not match any user in this service')
  })

  it('login não realizado quando todos os campos estiver em branco', () => {
    cy.clicarRealizarLogin()
    cy.validarMgsErroLogin('Epic sadface: Username is required')
  })

})