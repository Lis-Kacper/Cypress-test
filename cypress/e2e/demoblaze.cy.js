/**
 * Kompleksowe testy E2E dla sklepu Demoblaze
 * Scenariusze pozytywne i negatywne
 */

describe('AUTENTYKACJA', () => {
  
  beforeEach(() => {
    cy.visit('/');
  });

  it('Poprawne logowanie użytkownika', () => {
    cy.fixture('testData').then((data) => {
      cy.login(data.validUser.username, data.validUser.password);
      cy.get('#nameofuser').should('contain', `Welcome ${data.validUser.username}`);
      cy.screenshot('logowanie-sukces');
    });
  });

  it('Nieudane logowanie - błędne dane', () => {
    cy.fixture('testData').then((data) => {
      cy.login(data.invalidUser.username, data.invalidUser.password);
      cy.on('window:alert', (msg) => {
        expect(msg).to.include('User does not exist');
      });
      cy.screenshot('logowanie-blad');
    });
  });

  it('Rejestracja nowego użytkownika', () => {
    const newUser = `user_${Date.now()}`;
    cy.signup(newUser, 'Test123!');
    cy.on('window:alert', (msg) => {
      expect(msg).to.include('Sign up successful');
    });
    cy.screenshot('rejestracja-sukces');
  });

  it('Nieudana rejestracja - użytkownik istnieje', () => {
    cy.signup('test', 'test');
    cy.on('window:alert', (msg) => {
      expect(msg).to.include('This user already exist');
    });
    cy.screenshot('rejestracja-blad');
  });
});


describe('PRZEGLĄDANIE PRODUKTÓW', () => {
  
  beforeEach(() => {
    cy.visit('/');
  });

  it('Filtrowanie kategorii - Laptops', () => {
    cy.contains('Laptops').click();
    cy.get('.card-title').should('have.length.greaterThan', 0);
    cy.contains('Sony vaio i5').should('be.visible');
    cy.screenshot('kategoria-laptops');
  });

  it('Filtrowanie kategorii - Phones', () => {
    cy.contains('Phones').click();
    cy.get('.card-title').should('have.length.greaterThan', 0);
    cy.contains('Samsung galaxy s6').should('be.visible');
    cy.screenshot('kategoria-phones');
  });

  it('Filtrowanie kategorii - Monitors', () => {
    cy.contains('Monitors').click();
    cy.get('.card-title').should('have.length.greaterThan', 0);
    cy.screenshot('kategoria-monitors');
  });

  it('Otwiera szczegóły produktu', () => {
    cy.contains('Laptops').click();
    cy.contains('Sony vaio i5').click();
    cy.get('.name').should('contain', 'Sony vaio i5');
    cy.get('.price-container').should('contain', '$');
    cy.screenshot('szczegoly-produktu');
  });
});


describe('KOSZYK', () => {
  
  beforeEach(() => {
    cy.visit('/');
  });

  it('Dodaje produkt do koszyka', () => {
    cy.contains('Laptops').click();
    cy.contains('Sony vaio i5').click();
    cy.addToCart();
    cy.on('window:alert', (msg) => {
      expect(msg).to.equal('Product added');
    });
    cy.visit('/cart.html');
    // Weryfikacja tabeli koszyka
    cy.get('#tbodyid > tr').should('have.length.greaterThan', 0);
    cy.get('#tbodyid').should('contain', 'Sony vaio i5');
    cy.screenshot('koszyk-z-produktem');
  });

  it('Usuwa produkt z koszyka', () => {
    // Najpierw dodaj
    cy.contains('Laptops').click();
    cy.contains('Sony vaio i5').click();
    cy.addToCart();
    cy.visit('/cart.html');
    
    // Usuń produkt
    cy.contains('Delete').click();
    cy.wait(1000);
    cy.get('#tbodyid > tr').should('have.length', 0);
    cy.screenshot('koszyk-pusty');
  });
});


describe('PROCES ZAKUPU - MODAL', () => {
  
  beforeEach(() => {
    cy.visit('/');
    cy.contains('Laptops').click();
    cy.contains('Sony vaio i5').click();
    cy.addToCart();
    cy.visit('/cart.html');
  });

  it('Składa zamówienie z poprawnymi danymi', () => {
    cy.fixture('testData').then((data) => {
      cy.contains('Place Order').click();
      cy.get('#orderModal').should('be.visible');
      
      // Wypełnienie formularza
      cy.fillOrderForm(
        data.order.name,
        data.order.country,
        data.order.city,
        data.order.card,
        data.order.month,
        data.order.year
      );
      cy.screenshot('formularz-zamowienia');
      
      cy.contains('Purchase').click();
      
      // Weryfikacja potwierdzenia (SweetAlert)
      cy.get('.sweet-alert').should('be.visible');
      cy.get('.sweet-alert h2').should('contain', 'Thank you for your purchase!');
      cy.screenshot('zamowienie-sukces');
    });
  });

  it('Nie można złożyć zamówienia z pustym formularzem', () => {
    cy.contains('Place Order').click();
    cy.get('#orderModal').should('be.visible');
    cy.contains('Purchase').click();
    
    cy.on('window:alert', (msg) => {
      expect(msg).to.include('fill');
    });
    cy.screenshot('zamowienie-blad-pusty-formularz');
  });
});


describe('OKNA MODALNE I INTERAKCJE UI', () => {
  
  beforeEach(() => {
    cy.visit('/');
  });

  it('Modal Contact - wysyłanie wiadomości', () => {
    cy.contains('Contact').click();
    cy.get('#exampleModal').should('be.visible');
    
    // Wypełnienie formularza kontaktowego
    cy.get('#recipient-email').type('test@test.pl');
    cy.get('#recipient-name').type('Jan Testowy');
    cy.get('#message-text').type('Testowa wiadomość');
    cy.screenshot('modal-contact');
    
    cy.contains('Send message').click();
    cy.on('window:alert', (msg) => {
      expect(msg).to.include('Thanks');
    });
  });

  it('Modal About Us - wyświetla wideo', () => {
    cy.contains('About us').click();
    cy.get('#videoModal').should('be.visible');
    cy.get('#videoModal video, #videoModal .vjs-poster').should('exist');
    cy.screenshot('modal-about-us');
    cy.get('#videoModal .close').click();
  });

  it('Karuzela - nawigacja slajdów', () => {
    cy.get('#carouselExampleIndicators').should('be.visible');
    cy.get('.carousel-control-next').click();
    cy.wait(500);
    cy.screenshot('karuzela-slajd-2');
    cy.get('.carousel-control-prev').click();
    cy.wait(500);
    cy.screenshot('karuzela-slajd-1');
  });

  it('Nawigacja - linki działają poprawnie', () => {
    cy.get('#cartur').click();
    cy.url().should('include', 'cart.html');
    cy.screenshot('nawigacja-koszyk');
  });
});