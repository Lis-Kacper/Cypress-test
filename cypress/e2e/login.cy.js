describe('Logowanie', () => {

  it('poprawne logowanie użytkownika', () => {

    const user = 'test';
    const pass = 'test';

    cy.visit('https://demoblaze.com');

    // otwarcie okna logowania
    cy.get('#login2')
      .should('be.visible')
      .click();

    // czekamy aż modal się odsłoni
    cy.get('#logInModal', { timeout:10000 })
      .should('be.visible');

    // wpisujemy dane
    cy.get('#loginusername').clear().type(user);
    cy.get('#loginpassword').clear().type(pass);

    // klikamy login
    cy.get('#logInModal .btn-primary')
      .contains('Log in')
      .click({ force:true });

    // sprawdzamy czy użytkownik jest zalogowany
    cy.contains(`Welcome ${user}`, { timeout:10000 })
      .should('be.visible');
  });

});
