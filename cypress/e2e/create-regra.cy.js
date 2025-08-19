/// <reference types="cypress" />
describe("Regra - Criar nova regra", () => {
  beforeEach(() => {
    cy.login();
  });
  
  it("tests Regra - Criar nova regra", () => {
    cy.origin(Cypress.env("BASE_URL"), () => {
      cy.get("div.logo-slot span.p-button-icon").click();
      cy.get("#pv_id_6 > div:nth-of-type(3) a").click();
      cy.get("div.v-field__field > div").click();
      cy.get("button:nth-of-type(3) i").click();
      cy.get("#nome").click();
      cy.get("#nome").type("Nova regra teste");
      cy.get("#input-v-18").click();
      cy.get("#input-v-23").click();
      cy.get("#justificativa").click();
      cy.get("#justificativa").type(
        "testando a criação de uma nova regra 1000km"
      );
      cy.get("div.v-field__field > div").click();
      cy.get("div.v-list-item").click();
      cy.get("div:nth-of-type(3) > div:nth-of-type(2) input").click();
      cy.get("div:nth-of-type(3) > div:nth-of-type(2) input").type("1000");
      cy.get(
        "#app-main > div > div > div > div > div > div:nth-of-type(3)"
      ).click();
      cy.get("button.bg-primary > span.v-btn__content").click();
      cy.get("h3").should("contain", "Sucesso").wait(1000);
      cy.get("div.p-dialog-mask span.p-button-label").click();
    });
  });
});
