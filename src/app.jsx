import { COLORS } from "./constants/index.js";
import { useWardrobe } from "./hooks/index.js";
import {
  Header,
  FilterBar,
  CategorySection,
  FooterBar,
} from "./components/index.js";

export default function App() {
  const wardrobe = useWardrobe();

  return (
    <div
      style={{
        fontFamily: "'DM Sans',system-ui,sans-serif",
        background: COLORS.cream,
        minHeight: "100vh",
        color: COLORS.ink,
      }}
    >
      <Header
        grandTotal={wardrobe.grandTotal}
        checkedCount={wardrobe.checkedCount}
        totalCount={wardrobe.allItems.length}
        checkedTotal={wardrobe.checkedTotal}
        progressPercent={wardrobe.progressPercent}
      />

      <FilterBar
        activeFilter={wardrobe.activeFilter}
        onFilterChange={wardrobe.setActiveFilter}
        isHideAcquired={wardrobe.isHideAcquired}
        onToggleHide={(event) =>
          wardrobe.setIsHideAcquired(event.target.checked)
        }
      />

      <div
        style={{
          maxWidth: 1140,
          margin: "0 auto",
          padding: "26px 28px 110px",
        }}
      >
        {wardrobe.visibleCategories.map((category) => (
          <CategorySection
            key={category.id}
            category={category}
            checked={wardrobe.checked}
            isHideAcquired={wardrobe.isHideAcquired}
            onToggle={wardrobe.toggleItem}
            onAddItem={wardrobe.addItem}
            onRemoveItem={wardrobe.removeItem}
          />
        ))}
      </div>

      <FooterBar
        grandTotal={wardrobe.grandTotal}
        checkedCount={wardrobe.checkedCount}
        checkedTotal={wardrobe.checkedTotal}
        totalCount={wardrobe.allItems.length}
        onReset={wardrobe.resetChecked}
      />
    </div>
  );
}
