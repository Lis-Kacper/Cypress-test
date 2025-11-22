/**
 * Custom commands dla testów Demoblaze
 * @description Zestaw komend pomocniczych
 */

// Otwieranie modalu logowania
Cypress.Commands.add('openLoginModal', () => {
  cy.get('#login2').should('be.visible').click();
  cy.get('#logInModal', { timeout: 10000 }).should('be.visible');
});

// Logowanie użytkownika
Cypress.Commands.add('login', (username, password) => {
  cy.openLoginModal();
  cy.get('#loginusername').clear().type(username);
  cy.get('#loginpassword').clear().type(password);
  cy.get('#logInModal .btn-primary').contains('Log in').click({ force: true });
});

// Otwieranie modalu rejestracji
Cypress.Commands.add('openSignupModal', () => {
  cy.get('#signin2').should('be.visible').click();
  cy.get('#signInModal', { timeout: 10000 }).should('be.visible');
});

// Rejestracja użytkownika
Cypress.Commands.add('signup', (username, password) => {
  cy.openSignupModal();
  cy.get('#sign-username').clear().type(username);
  cy.get('#sign-password').clear().type(password);
  cy.get('#signInModal .btn-primary').contains('Sign up').click({ force: true });
});

// Dodawanie produktu do koszyka
Cypress.Commands.add('addProductToCart', (productName) => {
  cy.contains(productName).click();
  cy.contains('Add to cart').click();
  cy.on('window:alert', (msg) => {
    expect(msg).to.equal('Product added');
  });
  cy.wait(500);
});

// Nawigacja do kategorii
Cypress.Commands.add('goToCategory', (categoryName) => {
  cy.contains('.list-group-item', categoryName).click();
  cy.wait(500);
});

// Wypełnianie formularza zamówienia
Cypress.Commands.add('fillOrderForm', (data) => {
  cy.get('#name').type(data.name);
  cy.get('#country').type(data.country);
  cy.get('#city').type(data.city);
  cy.get('#card').type(data.card);
  cy.get('#month').type(data.month);
  cy.get('#year').type(data.year);
});

// Weryfikacja zalogowanego użytkownika
Cypress.Commands.add('verifyLoggedIn', (username) => {
  cy.get('#nameofuser', { timeout: 10000 })
    .should('be.visible')
    .and('contain', `Welcome ${username}`);
});

// Wylogowanie
Cypress.Commands.add('logout', () => {
  cy.get('#logout2').should('be.visible').click();
  cy.get('#login2').should('be.visible');
});