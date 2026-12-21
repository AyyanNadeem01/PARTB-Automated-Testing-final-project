
describe('Custom Commands Practice', () => {

    it('Login using reusable custom command', () => {
        cy.login();

        cy.url().should('include', '/inventory.html');
        cy.get('.title').should('have.text', 'Products');
    });

});
