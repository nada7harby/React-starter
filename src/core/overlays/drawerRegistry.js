/* Map a drawer key to its component. Register feature drawers here so any
   part of the app can trigger them with openDrawer("key", props). */
export const drawerRegistry = {};

export function registerDrawer(key, component) {
  drawerRegistry[key] = component;
}
