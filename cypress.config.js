const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://demoblaze.com",
    specPattern: "cypress/e2e/**/*.cy.{js,ts}",
    supportFile: "cypress/support/e2e.js",
    setupNodeEvents(on, config) {
      // Plugin do screenshotów visual regression
      const { addMatchImageSnapshotPlugin } = require('@simonsmith/cypress-image-snapshot/plugin');
      addMatchImageSnapshotPlugin(on);
      
      // Plugin do raportów mochawesome
      require('cypress-mochawesome-reporter/plugin')(on);
      
      return config;
    },
  },
  // Wideo i screenshoty
  video: true,
  videosFolder: 'cypress/videos',
  screenshotsFolder: 'cypress/screenshots',
  screenshotOnRunFailure: true,
  
  // Reporter mochawesome
  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: {
    reportDir: 'cypress/reports',
    overwrite: false,
    html: true,
    json: true,
    embeddedScreenshots: true,
    inlineAssets: true,
    saveJson: true,
    charts: true,
    reportTitle: 'Demoblaze - Raport Testów E2E',
    reportPageTitle: 'Cypress Test Report'
  },
  
  // Timeouty
  defaultCommandTimeout: 10000,
  pageLoadTimeout: 30000,
  
  // Viewport
  viewportWidth: 1280,
  viewportHeight: 720,
});