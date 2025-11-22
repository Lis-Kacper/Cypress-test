/**
 * Testy przeglądania produktów i kategorii
 */
describe('Demoblaze - Przeglądanie produktów', () => {
  
  beforeEach(() => {
    cy.visit('/');
  });

  context('Filtrowanie kategorii', () => {
    
    it('Wyświetla produkty z kategorii Phones', () => {
      cy.goToCategory('Phones');
      cy.get('.card-title').should('have.length.greaterThan', 0);
      cy.contains('Samsung galaxy s6').should('be.visible');
      cy.screenshot('category-phones');
    });

    it('Wyświetla produkty z kategorii Laptops', () => {
      cy.goToCategory('Laptops');
      cy.get('.card-title').should('have.length.greaterThan', 0);
      cy.contains('Sony vaio i5').should('be.visible');
      cy.screenshot('category-laptops');
    });

    it('Wyświetla produkty z kategorii Monitors', () => {
      cy.goToCategory('Monitors');
      cy.get('.card-title').should('have.length.greaterThan', 0);
      cy.contains('Apple monitor 24').should('be.visible');
      cy.screenshot('category-monitors');
    });

    it('Przełączanie między kategoriami działa poprawnie', () => {
      cy.fixture('products').then((products) => {
        products.categories.forEach((category) => {
          cy.goToCategory(category);
          cy.get('.card-title').should('have.length.greaterThan', 0);
        });
      });
    });
  });

  context('Szczegóły produktu', () => {
    
    it('Otwiera stronę produktu i sprawdza elementy', () => {
      cy.goToCategory('Laptops');
      cy.contains('Sony vaio i5').click();
      
      cy.get('.name').should('contain', 'Sony vaio i5');
      cy.get('.price-container').should('contain', '$790');
      cy.get('#more-information').should('exist');
      cy.contains('Add to cart').should('be.visible');
      cy.screenshot('product-details');
    });

    it('Sprawdza opis produktu', () => {
      cy.goToCategory('Phones');
      cy.contains('Samsung galaxy s6').click();
      
      cy.get('.name').should('contain', 'Samsung galaxy s6');
      cy.get('#more-information').should('not.be.empty');
      cy.screenshot('product-description');
    });
  });

  context('Nawigacja produktowa', () => {
    
    it('Powrót do strony głównej z produktu', () => {
      cy.goToCategory('Laptops');
      cy.contains('Sony vaio i5').click();
      cy.get('.name').should('be.visible');
      
      cy.get('#nava').click(); // Logo = home
      cy.url().should('eq', 'https://demoblaze.com/');
      cy.get('.card-title').should('have.length.greaterThan', 5);
    });
  });

  context('Visual regression - screenshoty', () => {
    
    it('Strona główna - visual test', () => {
      cy.wait(1000);
      cy.matchImageSnapshot('homepage');
    });

    it('Kategoria Laptops - visual test', () => {
      cy.goToCategory('Laptops');
      cy.wait(1000);
      cy.matchImageSnapshot('category-laptops-visual');
    });
  });
});