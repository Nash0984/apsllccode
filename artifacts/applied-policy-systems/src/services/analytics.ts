/**
 * Development-only interaction logging. Never pass form values or user content.
 */

export const trackInteraction = (componentName: string, action: string) => {
  const timestamp = new Date().toISOString();
  console.info(
    JSON.stringify({
      event: 'ui.interaction',
      timestamp,
      component: componentName.slice(0, 80),
      action: action.slice(0, 80),
    }),
  );
};
