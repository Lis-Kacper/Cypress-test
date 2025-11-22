describe('Rejestracja', () => {

  it('poprawna rejestracja nowego użytkownika', () => {

    const user = 'user' + Date.now();
    const pass = 'Test123!';

    cy.visit('https://demoblaze.com');

    // otwarcie modalu rejestracji
    cy.get('#signin2')
      .should('be.visible')
      .click();

    // upewniamy się że modal jest widoczny
    cy.get('#signInModal', { timeout: 10000 })
      .should('be.visible');

    // uzupełniamy formularz
    cy.get('#sign-username').type(user);
    cy.get('#sign-password').type(pass);

    // klikamy w Sign up
    cy.get('#signInModal .btn-primary')
      .contains('Sign up')
      .click({ force:true });

    // obsługa alertu
    cy.on('window:alert', (tekst) => {
      expect(tekst).to.include('Sign up successful.');
    });
  });

});
