/*
 * ESLint configuration for the backend package.
 *
 * Extends the shared @backstage/cli config for the package's `backstage.role`
 * (declared in package.json). Using the factory directly instead of an
 * `extends: "@backstage/cli/config/eslint.backend.js"` string avoids eslint's
 * package-name normalization mangling the path into a non-existent package.
 */
const { createPackageConfig } = require('@backstage/cli/config/eslint-factory');

module.exports = createPackageConfig(__dirname);