const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: 'rx2ihw',
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
