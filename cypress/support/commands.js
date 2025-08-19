Cypress.Commands.add('login', () => {
    cy.visit(Cypress.env("CENTRAL_URL"));
    cy.get("#btnCentral").click();
    cy.get("#attribute_central").click();
    cy.get("#attribute_central").type(Cypress.env("USER"));
    cy.get("#password").type(Cypress.env("PASSWORD"));
    cy.get("#btn-central-acessar").click();
})