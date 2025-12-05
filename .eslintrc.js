module.exports = {
  plugins: ['jsx-a11y'],
  extends: [
    'react-app',
    'plugin:jsx-a11y/recommended'
  ],
  rules: {
    // You can customize rules here
  },
  settings: {
    'import/resolver': {
      node: {
        extensions: ['.js', '.jsx']
      }
    }
  }
};

