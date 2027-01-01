/*
 * ESLint configuration for the frontend package.
 *
 * Extends the shared @backstage/cli config for the package's `backstage.role`
 * (declared in package.json). Using the factory directly instead of an
 * `extends: "@backstage/cli/config/.eslintrc.js"` string avoids eslint's
 * package-name normalization mangling the path into a non-existent package.
 */
const { createPackageConfig } = require('@backstage/cli/config/eslint-factory');

module.exports = createPackageConfig(__dirname, {
  rules: {
    // This package compiles JSX with the automatic runtime (tsconfig
    // "jsx": "react-jsx"), so React does not need to be in scope in every
    // JSX file. The @spotify/eslint-config-react default assumes the classic
    // runtime and is turned off here to match.
    'react/react-in-jsx-scope': 'off',
  },
});