/**
 * Re-export of the sandboxd Deploy scaffolder action.
 *
 * The actual implementation lives in the backend package because
 * createTemplateAction requires server-side execution.
 */
// eslint-disable-next-line @backstage/no-mixed-plugin-imports
export { sandboxdDeployAction } from '@internal/backstage-plugin-sandboxd-backend';
