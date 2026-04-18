import { useState, useMemo, useCallback } from "react";
import { WARDROBE_CATEGORIES } from "../data/index.js";
import { generateUid } from "../utils/index.js";

/**
 * Core state management hook for the wardrobe application.
 * Handles categories, checked state, filtering, and item CRUD.
 * @returns {object} Wardrobe state and action dispatchers.
 */
export function useWardrobe() {
  const [categories, setCategories] = useState(WARDROBE_CATEGORIES);
  const [checked, setChecked] = useState({});
  const [activeFilter, setActiveFilter] = useState("all");
  const [isHideAcquired, setIsHideAcquired] = useState(false);

  const allItems = useMemo(
    () => categories.flatMap((cat) => cat.items),
    [categories],
  );

  const grandTotal = useMemo(
    () => allItems.reduce((sum, item) => sum + item.price * item.qty, 0),
    [allItems],
  );

  const checkedCount = useMemo(
    () => allItems.filter((item) => checked[item.id]).length,
    [allItems, checked],
  );

  const checkedTotal = useMemo(
    () =>
      allItems
        .filter((item) => checked[item.id])
        .reduce((sum, item) => sum + item.price * item.qty, 0),
    [allItems, checked],
  );

  const progressPercent = allItems.length
    ? (checkedCount / allItems.length) * 100
    : 0;

  const visibleCategories = useMemo(
    () =>
      categories.filter(
        (cat) => activeFilter === "all" || cat.filter === activeFilter,
      ),
    [categories, activeFilter],
  );

  const toggleItem = useCallback((itemId) => {
    setChecked((prev) => ({ ...prev, [itemId]: !prev[itemId] }));
  }, []);

  const resetChecked = useCallback(() => {
    if (window.confirm("Reset all checkmarks?")) {
      setChecked({});
    }
  }, []);

  const addItem = useCallback((categoryId, formData) => {
    const item = {
      id: generateUid(),
      name: formData.name.trim(),
      brand: formData.brand.trim() || "Custom",
      qty: parseInt(formData.qty, 10) || 1,
      price: parseFloat(formData.price) || 0,
      desc: formData.desc.trim(),
      link: formData.link.trim() || "#",
      tags: formData.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      isCustom: true,
    };

    setCategories((prev) =>
      prev.map((cat) =>
        cat.id === categoryId
          ? { ...cat, items: [...cat.items, item] }
          : cat,
      ),
    );
  }, []);

  const removeItem = useCallback((categoryId, itemId) => {
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id === categoryId
          ? { ...cat, items: cat.items.filter((item) => item.id !== itemId) }
          : cat,
      ),
    );
    setChecked((prev) => {
      const next = { ...prev };
      delete next[itemId];
      return next;
    });
  }, []);

  return {
    categories,
    visibleCategories,
    checked,
    activeFilter,
    isHideAcquired,
    allItems,
    grandTotal,
    checkedCount,
    checkedTotal,
    progressPercent,
    setActiveFilter,
    setIsHideAcquired,
    toggleItem,
    resetChecked,
    addItem,
    removeItem,
  };
}
