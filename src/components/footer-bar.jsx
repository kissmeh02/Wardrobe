import { COLORS } from "../constants/index.js";
import { formatCurrency } from "../utils/index.js";

/**
 * Fixed bottom bar showing grand total, acquisition stats, and reset.
 * @param {object} props
 * @param {number} props.grandTotal - Total estimated cost.
 * @param {number} props.checkedCount - Number of acquired items.
 * @param {number} props.checkedTotal - Total cost of acquired items.
 * @param {number} props.totalCount - Total number of items.
 * @param {function} props.onReset - Reset all checkmarks.
 */
export function FooterBar({
  grandTotal,
  checkedCount,
  checkedTotal,
  totalCount,
  onReset,
}) {
  const hasAcquired = checkedCount > 0;

  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        background: COLORS.ink,
        borderTop: `2px solid ${COLORS.gold}`,
        padding: "9px 28px",
        zIndex: 200,
      }}
    >
      <div
        style={{
          maxWidth: 1140,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          gap: 16,
        }}
      >
        <div>
          <div
            style={{
              fontSize: 9,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: COLORS.tan,
              fontFamily: "monospace",
            }}
          >
            Grand Total
          </div>
          <div
            style={{
              fontFamily: "Georgia,serif",
              fontSize: 17,
              fontWeight: 700,
              color: COLORS.goldLight,
            }}
          >
            {hasAcquired
              ? `${formatCurrency(grandTotal - checkedTotal)} remaining`
              : formatCurrency(grandTotal)}
          </div>
        </div>

        <div
          style={{
            fontSize: 10,
            color: COLORS.grey,
            fontFamily: "monospace",
          }}
        >
          {hasAcquired
            ? `${checkedCount} acquired \u00b7 ${formatCurrency(checkedTotal)} spent`
            : `${totalCount} items total`}
        </div>

        <button
          onClick={onReset}
          style={{
            marginLeft: "auto",
            background: "transparent",
            border: "1px solid rgba(255,255,255,0.15)",
            color: COLORS.grey,
            padding: "5px 12px",
            fontSize: 9,
            letterSpacing: "0.11em",
            textTransform: "uppercase",
            cursor: "pointer",
            fontFamily: "monospace",
          }}
        >
          Reset All
        </button>
      </div>
    </div>
  );
}
