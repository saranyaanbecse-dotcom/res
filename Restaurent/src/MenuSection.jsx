import React from "react";
import MenuItem from "./MenuItem";

function MenuSection({ categoryTitle, items }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <h2 style={{ color: "#d35400" }}>{categoryTitle}</h2>
      <ul style={{ listStyleType: "none", padding: 0 }}>
        {items.map((item, index) => (
          <MenuItem
            key={index}
            name={item.name}
            price={item.price}
            isSpecial={item.isSpecial}
          />
        ))}
      </ul>
    </div>
  );
}

export default MenuSection;