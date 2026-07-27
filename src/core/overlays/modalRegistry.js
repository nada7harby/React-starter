/* Map a modal key to its component. Register feature modals here so any
   part of the app can trigger them with openModal("key", props). */
export const modalRegistry = {};

export function registerModal(key, component) {
  modalRegistry[key] = component;
}
