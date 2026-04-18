let counter = 9000;

/**
 * Generate a unique client-side ID for custom items.
 * @returns {string} e.g. "c9001"
 */
export function generateUid() {
  counter += 1;
  return "c" + counter;
}
