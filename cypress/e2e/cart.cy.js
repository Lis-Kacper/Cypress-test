describe('Demoblaze - Koszyk', () => {
  beforeEach(() => {
    cy.visit('/');
    cy.contains('Laptops').click();
    cy.contains('Sony vaio i5').click();
  });

  it('Dodaje produkt do koszyka i weryfikuje', () => {
    cy.contains('Add to cart').click();
    cy.on('window:alert', (msg) => {
      expect(msg).to.equal('Product added');
    });
    cy.visit('/cart.html');
    cy.get('#tbodyid > tr').should('have.length.greaterThan', 0);
  });

  it('Usuwa produkt z koszyka', () => {
    cy.contains('Add to cart').click();
    cy.on('window:alert', () => {});
    cy.visit('/cart.html');
    cy.get('#tbodyid > tr').first().within(() => {
      cy.contains('Delete').click();
    });
    cy.wait(500);
    cy.get('#tbodyid > tr').should('have.length', 0);
  });
});
