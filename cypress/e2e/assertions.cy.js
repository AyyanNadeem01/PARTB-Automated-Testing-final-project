
describe('Assertion Practice', () => {

    beforeEach(() => {
        cy.visit('https://www.saucedemo.com/');
    });

    it('Assertion 1 - Check username field visibility', () => {
        cy.get('[data-test="username"]')
            .should('be.visible');
    });

    it('Assertion 2 - Check login button text', () => {
        cy.get('[data-test="login-button"]')
    .should('have.attr', 'value', 'Login');
    });

    it('Assertion 3 - Check username field attribute', () => {
        cy.get('[data-test="username"]')
            .should('have.attr', 'placeholder', 'Username');
    });

    it('Negative Assertion - Error message should not exist initially', () => {
        cy.get('[data-test="error"]')
            .should('not.exist');
    });

    it('Alias Practice - Store and reuse username field', () => {
        cy.get('[data-test="username"]').as('usernameField');

        cy.get('@usernameField')
            .type('standard_user');

        cy.get('@usernameField')
            .should('have.value', 'standard_user');
    });

});
