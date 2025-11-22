import './commands';

Cypress.on('uncaught:exception', (err, runnable) => {
  // zapobiega failowi testu z powodu nieobsługanych błędów JS na stronie
  return false;
});
