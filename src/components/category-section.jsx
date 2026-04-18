import { useState } from "react";
import { COLORS, FILTER_LABELS } from "../constants/index.js";
import { formatCurrency } from "../utils/index.js";
import { Card } from "./card.jsx";
import { AddItemForm } from "./add-item-form.jsx";

/**
 * Renders a single wardrobe category: heading, note, item grid, and add form.
 * @param {object} props
 * @param {object} props.category - Category data with items array.
 * @param {object} props.checked - Map of item IDs to checked booleans.
 * @param {boolean} props.isHideAcquired - Whether to hide checked items.
 * @param {function} props.onToggle - Toggle item checked state.
 * @param {function} props.onAddItem - Add a custom item to this category.
 * @param {function} props.onRemoveItem - Remove a custom item.
 */
export function CategorySection({
  category,
  checked,
  isHideAcquired,
  onToggle,
  onAddItem,
  onRemoveItem,
}) {
  const [isAddingItem, setIsAddingItem] = useState(false);

  const categoryTotal = category.items.reduce(
    (sum, item) => sum + item.price * item.qty,
    0,
  );

  const visibleItems = isHideAcquired
    ? category.items.filter((item) => !checked[item.id])
    : category.items;

  if (isHideAcquired && visibleItems.length === 0 && !isAddingItem) {
    return null;
  }

  function handleAddSubmit(formData) {
    onAddItem(category.id, formData);
    setIsAddingItem(false);
  }

  return (
    <div style={{ marginBottom: 42 }}>
      <CategoryHeader
        name={category.name}
        filterLabel={FILTER_LABELS[category.filter]}
        total={categoryTotal}
        hasNote={!!category.note}
      />

      {category.note && <CategoryNote text={category.note} />}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill,minmax(285px,1fr))",
          gap: 2,
        }}
      >
        {visibleItems.map((item) => (
          <Card
            key={item.id}
            item={item}
            isChecked={!!checked[item.id]}
            onToggle={onToggle}
            onRemove={
              item.isCustom
                ? () => onRemoveItem(category.id, item.id)
                : null
            }
          />
        ))}
      </div>

      {isAddingItem ? (
        <AddItemForm
          categoryName={category.name}
          onSubmit={handleAddSubmit}
          onCancel={() => setIsAddingItem(false)}
        />
      ) : (
        <button
          onClick={() => setIsAddingItem(true)}
          style={{
            marginTop: 8,
            background: "transparent",
            border: `1px dashed ${COLORS.divider}`,
            color: COLORS.grey,
            padding: "7px 14px",
            fontSize: 10,
            letterSpacing: "0.11em",
            textTransform: "uppercase",
            cursor: "pointer",
            fontFamily: "monospace",
            width: "100%",
            textAlign: "left",
          }}
        >
          + Add custom item to this category
        </button>
      )}
    </div>
  );
}

function CategoryHeader({ name, filterLabel, total, hasNote }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "baseline",
        gap: 10,
        marginBottom: hasNote ? 6 : 14,
        paddingBottom: 10,
        borderBottom: `2px solid ${COLORS.ink}`,
      }}
    >
      <span
        style={{
          fontFamily: "Georgia,serif",
          fontSize: 17,
          fontWeight: 700,
        }}
      >
        {name}
      </span>
      <span
        style={{
          fontSize: 9,
          letterSpacing: "0.13em",
          textTransform: "uppercase",
          color: COLORS.grey,
          border: `1px solid ${COLORS.divider}`,
          padding: "2px 6px",
          fontFamily: "monospace",
        }}
      >
        {filterLabel}
      </span>
      <span
        style={{
          marginLeft: "auto",
          fontFamily: "monospace",
          fontSize: 11,
          color: COLORS.gold,
          flexShrink: 0,
        }}
      >
        {formatCurrency(total)}
      </span>
    </div>
  );
}

function CategoryNote({ text }) {
  return (
    <div
      style={{
        background: "#1a1a0e",
        border: `1px solid ${COLORS.gold}`,
        color: COLORS.goldLight,
        padding: "7px 12px",
        fontSize: 11,
        fontFamily: "monospace",
        marginBottom: 12,
        lineHeight: 1.5,
      }}
    >
      &#9656; {text}
    </div>
  );
}
