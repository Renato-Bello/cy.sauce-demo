import { homePage } from "../pages/home.page";
import { menuPage } from "../pages/menu.page";


Cypress.Commands.add('realizarLogout', () => {
  homePage.menu().should('be.visible').click()
  menuPage.logout().should('be.visible').click()
})

Cypress.Commands.add('validarOrdenacaoPorNome', (seletorItem, ordem = 'crescente') => {
  cy.get(seletorItem).then((itens) => {
    const nomesCapturados = [...itens].map(el => el.innerText.trim());
    const nomesOrdenados = [...nomesCapturados].sort((a, b) => a.localeCompare(b));

    if (ordem === 'decrescente') nomesOrdenados.reverse();

    expect(nomesCapturados).to.deep.equal(nomesOrdenados);
  })

});

Cypress.Commands.add('validarOrdenacaoPorPreco', (seletorItem, ordem = 'crescente') => {
  cy.get(seletorItem).then((itens) => {
    const precosCapturados = [...itens].map(el =>
      parseFloat(el.innerText.replace('$', '').trim())
    );
    const precosOrdenados = [...precosCapturados].sort((a, b) => a - b);

    if (ordem === 'decrescente') precosOrdenados.reverse();

    expect(precosCapturados).to.deep.equal(precosOrdenados);
  })
  });