describe('Demoblaze - Place Order', () => {
  beforeEach(() => {
    cy.visit('/');
    cy.contains('Laptops').click();
    cy.contains('Sony vaio i5').click();
    cy.contains('Add to cart').click();
    cy.wait(500);
    cy.visit('/cart.html');
  });

  it('Składa zamówienie przez modal Place Order', () => {
    cy.contains('Place Order').click();
    cy.get('#name').type('Adam Kowalski');
    cy.get('#country').type('Poland');
    cy.get('#city').type('Warsaw');
    cy.get('#card').type('4111111111111111');
    cy.get('#month').type('01');
    cy.get('#year').type('2026');
    cy.contains('Purchase').click();

    // demoblaze używa sweetalert — sprawdzamy treść
    cy.get('.sweet-alert').should('be.visible');
    cy.get('.sweet-alert > h2').should('contain', 'Thank you for your purchase!');
  });
});
