/**
 * Testy rejestracji - scenariusze pozytywne i negatywne
 */
describe('Demoblaze - Rejestracja', () => {
  
  beforeEach(() => {
    cy.visit('/');
  });

  context('Scenariusze pozytywne', () => {
    
    it('Poprawna rejestracja nowego użytkownika', () => {
      const uniqueUser = `cyUser_${Date.now()}`;
      const password = 'TestPass123!';
      
      cy.signup(uniqueUser, password);
      
      cy.on('window:alert', (msg) => {
        expect(msg).to.include('Sign up successful');
      });
      cy.screenshot('signup-success');
    });

    it('Modal rejestracji otwiera się i zamyka poprawnie', () => {
      cy.openSignupModal();
      cy.get('#signInModal').should('be.visible');
      cy.screenshot('signup-modal-open');
      
      cy.get('#signInModal .close').click();
      cy.get('#signInModal').should('not.be.visible');
    });
  });

  context('Scenariusze negatywne', () => {
    
    it('Nieudana rejestracja - użytkownik już istnieje', () => {
      // 'test' to istniejący użytkownik na demoblaze
      cy.signup('test', 'test123');
      
      cy.on('window:alert', (msg) => {
        expect(msg).to.include('This user already exist');
      });
      cy.screenshot('signup-failed-user-exists');
    });

    it('Próba rejestracji z pustymi polami', () => {
      cy.openSignupModal();
      cy.get('#signInModal .btn-primary').contains('Sign up').click({ force: true });
      
      cy.on('window:alert', (msg) => {
        expect(msg).to.match(/fill|empty/i);
      });
      cy.screenshot('signup-failed-empty');
    });
  });
});