/**
 * Re-export of the sandboxd Deploy scaffolder action.
 *
 * The actual implementation lives in the backend package because
 * createTemplateAction requires server-side execution.
 */

// The implementation lives in the backend package (createTemplateAction
// requires server-side execution); re-exported here so consuming apps can
// register the action from the frontend package surface as well.
// eslint-disable-next-line @backstage/no-mixed-plugin-imports
export { sandboxdDeployAction } from '@internal/backstage-plugin-sandboxd-backend';
