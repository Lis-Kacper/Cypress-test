/**
 * Kompletny test E2E - pełny przepływ użytkownika
 * Od rejestracji przez zakupy do wylogowania
 */
describe('Demoblaze - Pełny przepływ E2E', () => {
  
  it('Kompletny scenariusz: rejestracja -> logowanie -> zakup -> wylogowanie', () => {
    const uniqueUser = `e2eUser_${Date.now()}`;
    const password = 'E2ETestPass123!';
    
    // ========== 1. REJESTRACJA ==========
    cy.visit('/');
    cy.log('🔐 Krok 1: Rejestracja nowego użytkownika');
    cy.signup(uniqueUser, password);
    cy.on('window:alert', () => {});
    cy.wait(1500);
    cy.screenshot('e2e-01-signup');
    
    // ========== 2. LOGOWANIE ==========
    cy.visit('/');
    cy.log('🔑 Krok 2: Logowanie');
    cy.login(uniqueUser, password);
    cy.verifyLoggedIn(uniqueUser);
    cy.screenshot('e2e-02-login');
    
    // ========== 3. PRZEGLĄDANIE PRODUKTÓW ==========
    cy.log('📱 Krok 3: Przeglądanie kategorii Phones');
    cy.goToCategory('Phones');
    cy.get('.card-title').should('have.length.greaterThan', 0);
    cy.screenshot('e2e-03-browse');
    
    // ========== 4. SZCZEGÓŁY PRODUKTU ==========
    cy.log('🔍 Krok 4: Otwarcie szczegółów produktu');
    cy.contains('Samsung galaxy s6').click();
    cy.get('.name').should('contain', 'Samsung galaxy s6');
    cy.screenshot('e2e-04-product-details');
    
    // ========== 5. DODANIE DO KOSZYKA ==========
    cy.log('🛒 Krok 5: Dodanie produktu do koszyka');
    cy.contains('Add to cart').click();
    cy.on('window:alert', () => {});
    cy.wait(500);
    cy.screenshot('e2e-05-add-to-cart');
    
    // ========== 6. DODANIE DRUG