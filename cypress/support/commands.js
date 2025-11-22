Cypress.Commands.add('openLoginModal', () => {
  cy.contains('Log in').click();
});

Cypress.Commands.add('signup', (user, pass) => {
  cy.contains('Sign up').click();
  cy.get('#sign-username').type(user);
  cy.get('#sign-password').type(pass);
  cy.get('#signInModal .btn-primary').contains('Sign up').click();
});


Cypress.Commands.add('login', (user, pass) => {

  cy.contains('Log in', { matchCase: false })
      .scrollIntoView()
      .should('exist')
      .should('be.visible')
      .click({ force: true });

    cy.get('#logInModal', { timeout: 10000 })
      .should('be.visible');
});

