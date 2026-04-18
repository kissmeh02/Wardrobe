import { COLORS, FILTER_KEYS, FILTER_LABELS } from "../constants/index.js";

/**
 * Sticky filter bar with category buttons and "hide acquired" toggle.
 * @param {object} props
 * @param {string} props.activeFilter - Currently selected filter key.
 * @param {function} props.onFilterChange - Called with new filter key.
 * @param {boolean} props.isHideAcquired - Whether acquired items are hidden.
 * @param {function} props.onToggleHide - Toggles hide-acquired state.
 */
export function FilterBar({
  activeFilter,
  onFilterChange,
  isHideAcquired,
  onToggleHide,
}) {
  return (
    <div
      style={{
        background: COLORS.bone,
        borderBottom: `1px solid ${COLORS.divider}`,
        padding: "10px 28px",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <div
        style={{
          maxWidth: 1140,
          margin: "0 auto",
          display: "flex",
          gap: 5,
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        {FILTER_KEYS.map((key) => {
          const isActive = activeFilter === key;
          return (
            <button
              key={key}
              onClick={() => onFilterChange(key)}
              style={{
                background: isActive ? COLORS.ink : "transparent",
                color: isActive ? COLORS.cream : COLORS.grey,
                border: `1px solid ${isActive ? COLORS.ink : COLORS.divider}`,
                padding: "5px 11px",
                fontSize: 10,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                cursor: "pointer",
                fontFamily: "monospace",
              }}
            >
              {FILTER_LABELS[key]}
            </button>
          );
        })}

        <div
          style={{
            width: 1,
            height: 16,
            background: COLORS.divider,
            margin: "0 3px",
          }}
        />

        <label
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            fontSize: 10,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: COLORS.grey,
            cursor: "pointer",
            marginLeft: "auto",
            fontFamily: "monospace",
          }}
        >
          <input
            type="checkbox"
            checked={isHideAcquired}
            onChange={onToggleHide}
            style={{ accentColor: COLORS.gold }}
          />
          Hide acquired
        </label>
      </div>
    </div>
  );
}
