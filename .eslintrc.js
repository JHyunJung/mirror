module.exports = {
  root: true,
  extends: ['@react-native', 'prettier'],
  plugins: ['react', 'react-native'],
  rules: {
    'comma-dangle': 0,
    'react-native/no-unused-styles': 2,
    'react-native/split-platform-components': 2,
    'react-native/no-inline-styles': 2,
    'react-native/no-color-literals': 2,
    'react-native/no-raw-text': 2,
    'react-native/no-single-element-style-arrays': 2
  },
  parserOptions: {
    ecmaFeatures: {
      jsx: true
    }
  }
};
