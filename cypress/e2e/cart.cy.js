/**
 * Testy funkcjonalności koszyka
 */
describe('Demoblaze - Koszyk', () => {
  
  beforeEach(() => {
    cy.visit('/');
  });

  context('Dodawanie produktów', () => {
    
    it('Dodaje produkt do koszyka i weryfikuje', () => {
      cy.goToCategory('Laptops');
      cy.addProductToCart('Sony vaio i5');
      
      cy.visit('/cart.html');
      cy.get('#tbodyid > tr').should('have.length.greaterThan', 0);
      cy.get('#tbodyid').should('contain', 'Sony vaio i5');
      cy.screenshot('cart-with-product');
    });

    it('Dodaje wiele produktów z różnych kategorii', () => {
      // Laptop
      cy.goToCategory('Laptops');
      cy.addProductToCart('Sony vaio i5');
      
      // Telefon
      cy.visit('/');
      cy.goToCategory('Phones');
      cy.addProductToCart('Samsung galaxy s6');
      
      // Weryfikacja koszyka
      cy.visit('/cart.html');
      cy.get('#tbodyid > tr').should('have.length', 2);
      cy.get('#tbodyid').should('contain', 'Sony vaio i5');
      cy.get('#tbodyid').should('contain', 'Samsung galaxy s6');
      cy.screenshot('cart-multiple-products');
    });

    it('Dodaje ten sam produkt wielokrotnie', () => {
      cy.goToCategory('Laptops');
      
      // Dodaj 2 razy ten sam produkt
      cy.addProductToCart('Sony vaio i5');
      cy.visit('/');
      cy.goToCategory('Laptops');
      cy.addProductToCart('Sony vaio i5');
      
      cy.visit('/cart.html');
      cy.get('#tbodyid > tr').should('have.length', 2);
      cy.screenshot('cart-duplicate-products');
    });
  });

  context('Usuwanie produktów', () => {
    
    it('Usuwa pojedynczy produkt z koszyka', () => {
      cy.goToCategory('Laptops');
      cy.addProductToCart('Sony vaio i5');
      
      cy.visit('/cart.html');
      cy.get('#tbodyid > tr').should('have.length', 1);
      
      cy.get('#tbodyid > tr').first().within(() => {
        cy.contains('Delete').click();
      });
      
      cy.wait(1000);
      cy.get('#tbodyid > tr').should('have.length', 0);
      cy.screenshot('cart-empty-after-delete');
    });

    it('Usuwa jeden z wielu produktów', () => {
      // Dodaj 2 produkty
      cy.goToCategory('Laptops');
      cy.addProductToCart('Sony vaio i5');
      cy.visit('/');
      cy.goToCategory('Phones');
      cy.addProductToCart('Samsung galaxy s6');
      
      cy.visit('/cart.html');
      cy.get('#tbodyid > tr').should('have.length', 2);
      
      // Usuń pierwszy
      cy.get('#tbodyid > tr').first().within(() => {
        cy.contains('Delete').click();
      });
      
      cy.wait(1000);
      cy.get('#tbodyid > tr').should('have.length', 1);
      cy.screenshot('cart-after-partial-delete');
    });
  });

  context('Weryfikacja cen', () => {
    
    it('Suma cen jest poprawnie obliczana', () => {
      cy.fixture('products').then((products) => {
        const laptop = products.laptops[0]; // Sony vaio i5 - $790
        const phone = products.phones[0];   // Samsung galaxy s6 - $360
        const expectedTotal = laptop.price + phone.price; // 1150
        
        cy.goToCategory('Laptops');
        cy.addProductToCart(laptop.name);
        
        cy.visit('/');
        cy.goToCategory('Phones');
        cy.addProductToCart(phone.name);
        
        cy.visit('/cart.html');
        cy.get('#totalp').should('contain', expectedTotal);
        cy.screenshot('cart-total-price');
      });
    });
  });

  context('Nawigacja koszyka', () => {
    
    it('Link Cart w menu prowadzi do koszyka', () => {
      cy.get('#cartur').click();
      cy.url().should('include', 'cart.html');
    });

    it('Pusty koszyk wyświetla się poprawnie', () => {
      cy.visit('/cart.html');
      cy.get('#tbodyid > tr').should('have.length', 0);
      cy.screenshot('cart-empty');
    });
  });
});