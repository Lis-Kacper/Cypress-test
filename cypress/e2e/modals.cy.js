/**
 * Testy okien modalnych i elementów UI
 * Obejmuje: Contact, About Us, nawigację, karuzele
 */
describe('Demoblaze - Okna modalne i UI', () => {
  
  beforeEach(() => {
    cy.visit('/');
  });

  context('Modal Contact', () => {
    
    it('Otwiera modal Contact i wysyła wiadomość', () => {
      cy.contains('Contact').click();
      cy.get('#exampleModal').should('be.visible');
      
      cy.get('#recipient-email').type('test@example.com');
      cy.get('#recipient-name').type('Jan Testowy');
      cy.get('#message-text').type('To jest testowa wiadomość kontaktowa wysłana przez Cypress.');
      cy.screenshot('contact-form-filled');
      
      cy.get('#exampleModal .btn-primary').contains('Send message').click();
      
      cy.on('window:alert', (msg) => {
        expect(msg).to.include('Thanks');
      });
    });

    it('Zamyka modal Contact przyciskiem Close', () => {
      cy.contains('Contact').click();
      cy.get('#exampleModal').should('be.visible');
      
      cy.get('#exampleModal').contains('Close').click();
      cy.get('#exampleModal').should('not.be.visible');
    });

    it('Zamyka modal Contact przyciskiem X', () => {
      cy.contains('Contact').click();
      cy.get('#exampleModal').should('be.visible');
      
      cy.get('#exampleModal .close').click();
      cy.get('#exampleModal').should('not.be.visible');
    });

    it('Wysyłanie pustego formularza kontaktowego', () => {
      cy.contains('Contact').click();
      cy.get('#exampleModal .btn-primary').contains('Send message').click();
      
      // Demoblaze i tak akceptuje pusty formularz
      cy.on('window:alert', (msg) => {
        expect(msg).to.include('Thanks');
      });
    });
  });

  context('Modal About Us', () => {
    
    it('Otwiera modal About Us z wideo', () => {
      cy.contains('About us').click();
      cy.get('#videoModal').should('be.visible');
      
      // Sprawdź czy element wideo/poster istnieje
      cy.get('#videoModal .vjs-poster, #videoModal video').should('exist');
      cy.screenshot('about-us-modal');
    });

    it('Zamyka modal About Us', () => {
      cy.contains('About us').click();
      cy.get('#videoModal').should('be.visible');
      
      cy.get('#videoModal .close').click();
      cy.get('#videoModal').should('not.be.visible');
    });
  });

  context('Nawigacja strony', () => {
    
    it('Logo przekierowuje na stronę główną', () => {
      cy.goToCategory('Laptops');
      cy.url().should('include', '#');
      
      cy.get('#nava').click();
      cy.url().should('eq', 'https://demoblaze.com/');
    });

    it('Link Home działa poprawnie', () => {
      cy.goToCategory('Phones');
      cy.contains('.nav-link', 'Home').click();
      cy.get('.card-title').should('have.length.greaterThan', 5);
    });

    it('Link Cart przekierowuje do koszyka', () => {
      cy.get('#cartur').click();
      cy.url().should('include', 'cart.html');
    });

    it('Wszystkie linki nawigacyjne są widoczne', () => {
      cy.contains('Home').should('be.visible');
      cy.contains('Contact').should('be.visible');
      cy.contains('About us').should('be.visible');
      cy.contains('Cart').should('be.visible');
      cy.contains('Log in').should('be.visible');
      cy.contains('Sign up').should('be.visible');
    });
  });

  context('Karuzela/Slider', () => {
    
    it('Karuzela na stronie głównej jest widoczna', () => {
      cy.get('#carouselExampleIndicators').should('be.visible');
      cy.get('.carousel-item').should('have.length.greaterThan', 0);
      cy.screenshot('carousel-visible');
    });

    it('Przycisk Next przesuwa slajd', () => {
      cy.get('.carousel-control-next').click();
      cy.wait(700);
      cy.screenshot('carousel-slide-2');
    });

    it('Przycisk Previous przesuwa slajd', () => {
      cy.get('.carousel-control-next').click();
      cy.wait(500);
      cy.get('.carousel-control-prev').click();
      cy.wait(500);
      cy.screenshot('carousel-slide-back');
    });

    it('Wskaźniki karuzeli działają', () => {
      cy.get('.carousel-indicators li').should('have.length', 3);
      cy.get('.carousel-indicators li').eq(1).click();
      cy.wait(500);
      cy.screenshot('carousel-indicator-click');
    });
  });

  context('Footer', () => {
    
    it('Footer zawiera informacje kontaktowe', () => {
      cy.get('#footc').scrollIntoView();
      cy.get('#footc').should('contain', 'Address');
      cy.get('#footc').should('contain', 'Phone');
      cy.get('#footc').should('contain', 'Email');
      cy.screenshot('footer');
    });
  });
});