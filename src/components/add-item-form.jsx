import { useState } from "react";
import { COLORS } from "../constants/index.js";

const EMPTY_FORM = {
  name: "",
  brand: "",
  qty: "1",
  price: "",
  desc: "",
  link: "",
  tags: "",
};

const INPUT_STYLE = {
  background: "white",
  border: `1px solid ${COLORS.divider}`,
  padding: "7px 10px",
  fontSize: 12,
  fontFamily: "inherit",
  width: "100%",
  outline: "none",
  color: COLORS.ink,
  boxSizing: "border-box",
};

/**
 * Inline form for adding a custom item to a category.
 * @param {object} props
 * @param {string} props.categoryName - Display name of the target category.
 * @param {function} props.onSubmit - Called with form data when valid.
 * @param {function} props.onCancel - Called when user cancels.
 */
export function AddItemForm({ categoryName, onSubmit, onCancel }) {
  const [form, setForm] = useState(EMPTY_FORM);

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!form.name.trim() || !form.price) return;
    onSubmit(form);
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        marginTop: 8,
        background: "white",
        border: `1px solid ${COLORS.gold}`,
        padding: "14px",
      }}
    >
      <div
        style={{
          fontFamily: "monospace",
          fontSize: 10,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: COLORS.gold,
          marginBottom: 10,
        }}
      >
        Add to: {categoryName}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 7,
          marginBottom: 7,
        }}
      >
        <input
          style={INPUT_STYLE}
          placeholder="Item name *"
          value={form.name}
          onChange={(event) => updateField("name", event.target.value)}
          required
        />
        <input
          style={INPUT_STYLE}
          placeholder="Brand"
          value={form.brand}
          onChange={(event) => updateField("brand", event.target.value)}
        />
        <input
          style={INPUT_STYLE}
          placeholder="Price CAD *"
          type="number"
          min="0"
          step="0.01"
          value={form.price}
          onChange={(event) => updateField("price", event.target.value)}
          required
        />
        <input
          style={INPUT_STYLE}
          placeholder="Quantity"
          type="number"
          min="1"
          value={form.qty}
          onChange={(event) => updateField("qty", event.target.value)}
        />
      </div>

      <input
        style={{ ...INPUT_STYLE, marginBottom: 7 }}
        placeholder="Description (optional)"
        value={form.desc}
        onChange={(event) => updateField("desc", event.target.value)}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 7,
          marginBottom: 11,
        }}
      >
        <input
          style={INPUT_STYLE}
          placeholder="Link https://..."
          value={form.link}
          onChange={(event) => updateField("link", event.target.value)}
        />
        <input
          style={INPUT_STYLE}
          placeholder="Tags: work, cold, formal..."
          value={form.tags}
          onChange={(event) => updateField("tags", event.target.value)}
        />
      </div>

      <div style={{ display: "flex", gap: 7 }}>
        <button
          type="submit"
          style={{
            background: COLORS.ink,
            color: COLORS.cream,
            border: "none",
            padding: "7px 16px",
            fontSize: 10,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            cursor: "pointer",
            fontFamily: "monospace",
          }}
        >
          Add Item
        </button>
        <button
          type="button"
          onClick={onCancel}
          style={{
            background: "transparent",
            color: COLORS.grey,
            border: `1px solid ${COLORS.divider}`,
            padding: "7px 12px",
            fontSize: 10,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            cursor: "pointer",
            fontFamily: "monospace",
          }}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
