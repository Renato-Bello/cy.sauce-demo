import loginData from '../fixtures/login.json'

describe('login', () => {
  beforeEach(() => {
    cy.acessarHome()
    const usuario = loginData.dadosLogin
    cy.preencherDadosLogin(usuario.username, usuario.password)
  })

  it('adicionar produtos no carrinho', () => {
    cy.adicionarTodosProdutosNoCarrinho()

  })

  it('remover produtos do carrinho', () => {
    cy.removerTodosOsProdutosDoCarrinho()
  })
})