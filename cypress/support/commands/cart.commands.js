import { homePage } from "../pages/home.page";

Cypress.Commands.add('adicionarTodosProdutosNoCarrinho', () => {
    homePage.listaDeProdutos().should('exist');

    cy.get('[data-test^="add-to-cart"]').then($btns => {
        const total = $btns.length;


        cy.wrap($btns).each($btn => {
            cy.wrap($btn)
                .scrollIntoView()
                .should('be.visible')
                .click();
        }).then(() => {
            homePage.badgeCarrinhoDeCompras().click()
            cy.get('.shopping_cart_badge').should('have.text', String(total));
        });
    });
});

Cypress.Commands.add('removerTodosOsProdutosDoCarrinho', () => {
    cy.get('body').then($b => {
        const hasItems = $b.find('[data-test^="remove"]').length > 0;
        if (!hasItems) return;

        homePage.butoomRemoverProdutos().each($btn => {
            cy.wrap($btn)
                .scrollIntoView()
                .should('be.visible')
                .click();
        });
    }).then(() => {
        homePage.butoomRemoverProdutos().should('not.exist');
        homePage.badgeCarrinhoDeCompras().should('not.exist');
    });
});