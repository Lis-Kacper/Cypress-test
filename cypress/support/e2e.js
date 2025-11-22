import './commands';
import 'cypress-mochawesome-reporter/register';
import { addMatchImageSnapshotCommand } from '@simonsmith/cypress-image-snapshot/command';

// Konfiguracja cypress-image-snapshot
addMatchImageSnapshotCommand({
  failureThreshold: 0.03,
  failureThresholdType: 'percent',
  customDiffConfig: { threshold: 0.1 },
  capture: 'viewport',
});

// Ignorowanie błędów JS na stronie demoblaze
Cypress.on('uncaught:exception', (err, runnable) => {
  return false;
});

// Hook przed każdym testem - czyszczenie stanu
beforeEach(() => {
  cy.clearLocalStorage();
  cy.clearCookies();
});
