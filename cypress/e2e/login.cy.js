/**
 * Testy logowania - scenariusze pozytywne i negatywne
 */
describe('Demoblaze - Logowanie', () => {
  
  beforeEach(() => {
    cy.visit('/');
  });

  context('Scenariusze pozytywne', () => {
    
    it('Poprawne logowanie z prawidłowymi danymi', () => {
      cy.fixture('users').then((users) => {
        cy.login(users.validUser.username, users.validUser.password);
        cy.verifyLoggedIn(users.validUser.username);
        cy.screenshot('login-success');
      });
    });

    it('Modal logowania otwiera się i zamyka poprawnie', () => {
      cy.openLoginModal();
      cy.get('#logInModal').should('be.visible');
      cy.screenshot('login-modal-open');
      
      cy.get('#logInModal .close').click();
      cy.get('#logInModal').should('not.be.visible');
    });

    it('Wylogowanie użytkownika działa poprawnie', () => {
      cy.fixture('users').then((users) => {
        cy.login(users.validUser.username, users.validUser.password);
        cy.verifyLoggedIn(users.validUser.username);
        cy.logout();
        cy.get('#login2').should('be.visible');
        cy.screenshot('logout-success');
      });
    });
  });

  context('Scenariusze negatywne', () => {
    
    it('Nieudane logowanie z błędnym hasłem', () => {
      cy.fixture('users').then((users) => {
        cy.login(users.validUser.username, 'wrongPassword123');
        
        cy.on('window:alert', (msg) => {
          expect(msg).to.include('Wrong password');
        });
        cy.screenshot('login-failed-wrong-password');
      });
    });

    it('Nieudane logowanie z nieistniejącym użytkownikiem', () => {
      cy.fixture('users').then((users) => {
        cy.login(users.invalidUser.username, users.invalidUser.password);
        
        cy.on('window:alert', (msg) => {
          expect(msg).to.include('User does not exist');
        });
        cy.screenshot('login-failed-user-not-exist');
      });
    });

    it('Próba logowania z pustymi polami', () => {
      cy.openLoginModal();
      cy.get('#logInModal .btn-primary').contains('Log in').click({ force: true });
      
      cy.on('window:alert', (msg) => {
        expect(msg).to.match(/fill|empty|username|password/i);
      });
      cy.screenshot('login-failed-empty-fields');
    });
  });
});