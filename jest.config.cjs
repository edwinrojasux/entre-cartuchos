module.exports = {
  testEnvironment: 'jsdom',

  transform: {
    '^.+\\.jsx?$': [
      'babel-jest',
      {
        presets: [
          ['@babel/preset-env', { targets: { node: 'current' } }],
          ['@babel/preset-react', { runtime: 'automatic' }]
        ]
      }
    ]
  },

  setupFilesAfterEnv: ['<rootDir>/src/setupTests.js'],

  moduleNameMapper: {
    '\\.(png|jpg|jpeg|webp|svg|gif)$':
      '<rootDir>/src/tests/fileMock.cjs'
  },

  collectCoverageFrom: [
    'src/**/*.{js,jsx}',
    '!src/tests/**',
    '!src/setupTests.js',
    '!src/main.jsx'
  ]
}