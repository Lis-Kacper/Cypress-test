describe('Demoblaze - Przegląd produktów', () => {
  beforeEach(() => cy.visit('/'));

  it('Filtruje kategorię Laptops i otwiera produkt', () => {
    cy.contains('Laptops').click();
    cy.get('.card-title').should('have.length.greaterThan', 0);
    cy.contains('Sony vaio i5').click();
    cy.get('.name').should('contain', 'Sony vaio i5');
    cy.get('.price-container').should('contain', '$');
  });
});
