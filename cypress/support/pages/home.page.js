export const homePage ={
menu: () => cy.get('#react-burger-menu-btn'),
listaDeProdutos: () => cy.get('.inventory_list'),
butoomRemoverProdutos: () => cy.get('[data-test^="remove"]'),
badgeCarrinhoDeCompras: () => cy.get('.shopping_cart_badge')

}