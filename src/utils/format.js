/**
 * Format a number as Canadian dollar currency string.
 * @param {number} amount - Dollar amount.
 * @returns {string} e.g. "$1,200 CAD"
 */
export function formatCurrency(amount) {
  return "$" + Number(amount).toLocaleString("en-CA") + " CAD";
}
