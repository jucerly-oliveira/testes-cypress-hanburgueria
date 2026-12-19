const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      on('before:browser:launch', (browser = {}, launchOptions) => {
        if (browser.family === 'chromium') {
          // Impede o navegador de tentar abrir apps externos (rawbt:, whatsapp:, etc.)
          launchOptions.args.push('--disable-features=ExternalProtocolDialog');
        }
        return launchOptions;
      });
    },
  },
});
