
describe('SauceDemo Navigation Tests', () => {

    it('Navigation Test 1 - Open shopping cart', () => {
        cy.visit('https://www.saucedemo.com/');

        cy.get('[data-test="username"]').type('standard_user');
        cy.get('[data-test="password"]').type('secret_sauce');
        cy.get('[data-test="login-button"]').click();

        cy.get('.shopping_cart_link').click();

        cy.url().should('include', '/cart.html');
        cy.get('.title').should('have.text', 'Your Cart');
    });

    it('Navigation Test 2 - Visit two pages in sequence', () => {
        cy.visit('https://www.saucedemo.com/');

        cy.get('[data-test="username"]').type('standard_user');
        cy.get('[data-test="password"]').type('secret_sauce');
        cy.get('[data-test="login-button"]').click();

        // First page: Products
        cy.get('.title').should('have.text', 'Products');
        cy.url().should('include', '/inventory.html');

        // Second page: Shopping Cart
        cy.get('.shopping_cart_link').click();

        cy.get('.title').should('have.text', 'Your Cart');
        cy.url().should('include', '/cart.html');
    });

});
