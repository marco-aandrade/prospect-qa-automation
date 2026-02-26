module.exports = {
  default: {
    // Feature files path
    paths: ['features/**/*.feature'],
    // Required files for execution
    require: [
      'features/support/**/*.js',
      'features/step-definitions/**/*.js'
    ],
    formatOptions:{
      "colorsEnabled": true,
      "snippetInterface": "async-await"
    },
    format: [
      'progress',                    // Console progress
      'html:reports/cucumber-report.html',  // HTML report
      'json:reports/cucumber-report.json',  // JSON report
    ],
    tags: 'not @ignore',
    publishQuiet: true,
    dryRun: false,
    worldParameters: {
      baseUrl: process.env.BASE_URL || 'http://localhost:3000',
      headless: process.env.HEADLESS !== 'false'
    },
    // parallel testing
    parallel: process.env.PARALLEL ? parseInt(process.env.PARALLEL) : 1
  },
  // UI test profile
  ui: {
    tags: '@ui',
    format: ['html:reports/ui-report.html']
  },
  // API test profile
  api: {
    tags: '@api',
    format: ['html:reports/api-report.html']
  },
  // smoke tests profile
  smoke: {
    tags: '@smoke',
    format: ['progress']
  },
  // Fast execution profile
  fast: {
    tags: 'not @slow',
    format: ['progress']
  }
};