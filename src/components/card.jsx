import { useState } from "react";
import { COLORS, TAG_STYLES, TAG_DEFAULT_STYLE } from "../constants/index.js";
import { formatCurrency } from "../utils/index.js";

/**
 * Individual wardrobe item card with check, hover, and shop link.
 * @param {object} props
 * @param {object} props.item - Item data object.
 * @param {boolean} props.isChecked - Whether item is marked acquired.
 * @param {function} props.onToggle - Toggle acquired state by item ID.
 * @param {function|null} props.onRemove - Remove handler (only for custom items).
 */
export function Card({ item, isChecked, onToggle, onRemove }) {
  const [isHovered, setIsHovered] = useState(false);

  function handleClick(event) {
    const isLink = event.target.closest("a");
    const isNoClick = event.target.closest("[data-noclk]");
    if (!isLink && !isNoClick) {
      onToggle(item.id);
    }
  }

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
      style={{
        background: isChecked ? COLORS.checkedBg : "white",
        border: `1px solid ${isHovered ? COLORS.ink : COLORS.divider}`,
        cursor: "pointer",
        transition: "all 0.15s",
        transform: isHovered ? "translate(-2px,-2px)" : "none",
        boxShadow: isHovered ? `4px 4px 0 ${COLORS.ink}` : "none",
        opacity: isChecked ? 0.55 : 1,
      }}
    >
      <div style={{ padding: "12px 13px" }}>
        <CardHeader item={item} isChecked={isChecked} />
        {item.desc && (
          <div
            style={{
              fontSize: 11,
              color: COLORS.grey,
              marginTop: 6,
              lineHeight: 1.5,
            }}
          >
            {item.desc}
          </div>
        )}
        <CardTags tags={item.tags} />
        <CardFooter item={item} onRemove={onRemove} />
      </div>
    </div>
  );
}

function CardHeader({ item, isChecked }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
      <div
        style={{
          width: 14,
          height: 14,
          minWidth: 14,
          border: `1.5px solid ${isChecked ? COLORS.gold : COLORS.divider}`,
          background: isChecked ? COLORS.gold : "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginTop: 2,
          transition: "all 0.2s",
          flexShrink: 0,
        }}
      >
        {isChecked && (
          <span style={{ color: "white", fontSize: 9, fontWeight: 700 }}>
            &#10003;
          </span>
        )}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 12, fontWeight: 600, lineHeight: 1.3 }}>
          {item.name}
          {item.isCustom && (
            <span
              style={{
                fontFamily: "monospace",
                fontSize: 7,
                color: COLORS.gold,
                marginLeft: 5,
                border: `1px solid ${COLORS.gold}`,
                padding: "1px 3px",
              }}
            >
              CUSTOM
            </span>
          )}
        </div>
        <div
          style={{
            fontFamily: "monospace",
            fontSize: 9,
            letterSpacing: "0.11em",
            textTransform: "uppercase",
            color: COLORS.gold,
            marginTop: 1,
          }}
        >
          {item.brand}
        </div>
      </div>
      <div
        style={{
          fontFamily: "monospace",
          fontSize: 9,
          color: COLORS.grey,
          background: COLORS.bone,
          padding: "2px 5px",
          flexShrink: 0,
        }}
      >
        x{item.qty}
      </div>
    </div>
  );
}

function CardTags({ tags }) {
  if (!tags || tags.length === 0) return null;

  return (
    <div style={{ marginTop: 5 }}>
      {tags.map((tag) => (
        <span
          key={tag}
          style={{
            display: "inline-block",
            fontFamily: "monospace",
            fontSize: 7,
            letterSpacing: "0.11em",
            textTransform: "uppercase",
            padding: "2px 5px",
            marginRight: 3,
            ...(TAG_STYLES[tag] || TAG_DEFAULT_STYLE),
          }}
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

function CardFooter({ item, onRemove }) {
  const hasLink = item.link && item.link !== "#";

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: 8,
        paddingTop: 7,
        borderTop: `1px solid ${COLORS.bone}`,
      }}
    >
      <div style={{ fontFamily: "Georgia,serif", fontSize: 13, fontWeight: 700 }}>
        {formatCurrency(item.price)}
        <span
          style={{
            fontFamily: "monospace",
            fontSize: 8,
            fontWeight: 400,
            color: COLORS.grey,
          }}
        >
          /item
        </span>
      </div>
      <div style={{ display: "flex", gap: 7, alignItems: "center" }}>
        {hasLink && (
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "monospace",
              fontSize: 9,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: COLORS.slate,
              textDecoration: "none",
              borderBottom: `1px solid ${COLORS.slate}`,
            }}
            onClick={(event) => event.stopPropagation()}
          >
            Shop &#8594;
          </a>
        )}
        {onRemove && (
          <button
            data-noclk="1"
            onClick={(event) => {
              event.stopPropagation();
              onRemove();
            }}
            style={{
              background: "transparent",
              border: "1px solid #8b3a2a",
              color: "#8b3a2a",
              padding: "2px 5px",
              fontSize: 7,
              letterSpacing: "0.1em",
              cursor: "pointer",
              fontFamily: "monospace",
            }}
          >
            REMOVE
          </button>
        )}
      </div>
    </div>
  );
}
