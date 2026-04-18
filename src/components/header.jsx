import { COLORS } from "../constants/index.js";
import { formatCurrency } from "../utils/index.js";

/**
 * Top banner with wardrobe title, sizing info, and cost summary.
 * @param {object} props
 * @param {number} props.grandTotal - Total estimated cost.
 * @param {number} props.checkedCount - Number of acquired items.
 * @param {number} props.totalCount - Total number of items.
 * @param {number} props.checkedTotal - Cost of acquired items.
 * @param {number} props.progressPercent - Acquisition progress 0-100.
 */
export function Header({
  grandTotal,
  checkedCount,
  totalCount,
  checkedTotal,
  progressPercent,
}) {
  return (
    <div
      style={{
        background: COLORS.ink,
        color: COLORS.cream,
        padding: "24px 28px 20px",
        borderBottom: `2px solid ${COLORS.gold}`,
      }}
    >
      <div
        style={{
          maxWidth: 1140,
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: "Georgia,serif",
              fontSize: "clamp(20px,3.5vw,40px)",
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: -1,
            }}
          >
            Master <span style={{ color: COLORS.goldLight }}>Wardrobe</span>
          </div>
          <div
            style={{
              fontSize: 10,
              letterSpacing: "0.13em",
              textTransform: "uppercase",
              color: COLORS.tan,
              marginTop: 5,
              fontFamily: "monospace",
            }}
          >
            Best of the Best &middot; Toronto &middot; Waist 33-34 &middot;
            Bootcut/Wide &middot; US 12
          </div>
        </div>

        <div
          style={{
            border: `1px solid ${COLORS.gold}`,
            padding: "11px 16px",
            minWidth: 210,
            textAlign: "right",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              fontSize: 9,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: COLORS.tan,
              fontFamily: "monospace",
            }}
          >
            Est. Total
          </div>
          <div
            style={{
              fontFamily: "Georgia,serif",
              fontSize: 21,
              fontWeight: 700,
              color: COLORS.goldLight,
            }}
          >
            {formatCurrency(grandTotal)}
          </div>
          <div
            style={{
              fontSize: 10,
              color: COLORS.grey,
              marginTop: 3,
              fontFamily: "monospace",
            }}
          >
            {checkedCount}/{totalCount} acquired &middot;{" "}
            {formatCurrency(checkedTotal)}
          </div>
          <div
            style={{
              height: 2,
              background: "rgba(255,255,255,0.1)",
              marginTop: 7,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                background: `linear-gradient(90deg,${COLORS.gold},${COLORS.goldLight})`,
                width: `${progressPercent}%`,
                transition: "width 0.4s",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
