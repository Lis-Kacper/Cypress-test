/**
 * Testy procesu zakupowego (checkout)
 * UWAGA: Poprawiona nazwa pliku z 'checkoput' na 'checkout'
 */
describe('Demoblaze - Proces zakupu (Checkout)', () => {
  
  beforeEach(() => {
    // Przygotuj koszyk z produktem
    cy.visit('/');
    cy.goToCategory('Laptops');
    cy.addProductToCart('Sony vaio i5');
    cy.visit('/cart.html');
  });

  context('Scenariusze pozytywne', () => {
    
    it('Składa zamówienie z poprawnymi danymi', () => {
      cy.fixture('orderData').then((orderData) => {
        cy.contains('Place Order').click();
        cy.get('#orderModal').should('be.visible');
        
        cy.fillOrderForm(orderData.validOrder);
        cy.screenshot('checkout-form-filled');
        
        cy.contains('Purchase').click();
        
        // SweetAlert z potwierdzeniem
        cy.get('.sweet-alert').should('be.visible');
        cy.get('.sweet-alert > h2').should('contain', 'Thank you for your purchase!');
        cy.screenshot('checkout-success');
        
        // Zamknij alert
        cy.get('.sweet-alert .confirm').click();
      });
    });

    it('Potwierdzenie zawiera dane zamówienia', () => {
      cy.fixture('orderData').then((orderData) => {
        cy.contains('Place Order').click();
        cy.fillOrderForm(orderData.validOrder);
        cy.contains('Purchase').click();
        
        cy.get('.sweet-alert').should('be.visible');
        // Sprawdź czy potwierdzenie zawiera numer karty (zamaskowany)
        cy.get('.sweet-alert').should('contain', 'Card Number');
        cy.get('.sweet-alert').should('contain', 'Amount');
        cy.screenshot('checkout-confirmation-details');
      });
    });
  });

  context('Scenariusze negatywne', () => {
    
    it('Nie można złożyć zamówienia z pustym formularzem', () => {
      cy.contains('Place Order').click();
      cy.get('#orderModal').should('be.visible');
      
      cy.contains('Purchase').click();
      
      cy.on('window:alert', (msg) => {
        expect(msg).to.match(/fill|name/i);
      });
      cy.screenshot('checkout-failed-empty');
    });

    it('Walidacja - brak danych karty', () => {
      cy.fixture('orderData').then((orderData) => {
        cy.contains('Place Order').click();
        
        // Wypełnij tylko imię i miasto
        cy.get('#name').type(orderData.partialOrder.name);
        cy.get('#city').type(orderData.partialOrder.city);
        
        cy.contains('Purchase').click();
        
        cy.on('window:alert', (msg) => {
          expect(msg).to.match(/fill|card/i);
        });
        cy.screenshot('checkout-partial-data');
      });
    });

    it('Walidacja - tylko numer karty bez innych danych', () => {
      cy.contains('Place Order').click();
      
      cy.get('#card').type('4111111111111111');
      cy.contains('Purchase').click();
      
      cy.on('window:alert', (msg) => {
        expect(msg).to.match(/fill|name/i);
      });
      cy.screenshot('checkout-only-card');
    });
  });

  context('Modal Place Order', () => {
    
    it('Modal otwiera się i zamyka przyciskiem X', () => {
      cy.contains('Place Order').click();
      cy.get('#orderModal').should('be.visible');
      cy.screenshot('order-modal-open');
      
      cy.get('#orderModal .close').click();
      cy.get('#orderModal').should('not.be.visible');
    });

    it('Modal zamyka się przyciskiem Close', () => {
      cy.contains('Place Order').click();
      cy.get('#orderModal').should('be.visible');
      
      cy.get('#orderModal').contains('Close').click();
      cy.get('#orderModal').should('not.be.visible');
    });

    it('Formularz czyści się po zamknięciu modalu', () => {
      cy.contains('Place Order').click();
      cy.get('#name').type('Test User');
      cy.get('#orderModal .close').click();
      
      cy.contains('Place Order').click();
      cy.get('#name').should('have.value', '');
    });
  });
});