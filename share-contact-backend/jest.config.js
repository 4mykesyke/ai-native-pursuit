export default {
  testEnvironment: 'node',
  testMatch: ['**/__tests__/**/*.js', '**/?(*.)+(spec|test).js'],
  collectCoverageFrom: [
    'server.js',
    '../index.html',
    '!**/node_modules/**',
    '!**/coverage/**'
  ]
}; 