import React from "react";
import MenuSection from "./MenuSection";

function App() {
  // Complete menu data categorized
  const menuData = {
    Appetizers: [
      { name: "Spring Rolls", price: 120, isSpecial: false },
      { name: "Spicy Nachos", price: 150, isSpecial: true },
    ],
    "Main Courses": [
      { name: "Grilled Chicken", price: 250, isSpecial: true },
      { name: "Pasta Alfredo", price: 200, isSpecial: false },
    ],
    Desserts: [
      { name: "Chocolate Lava Cake", price: 180, isSpecial: true },
      { name: "Vanilla Ice Cream", price: 100, isSpecial: false },
    ],
  };

  return (
    <div style={{ textAlign: "center", fontFamily: "Arial", padding: "20px" }}>
      <h1>🍔 Restaurant Menu Display Board</h1>
      {Object.keys(menuData).map((category) => (
        <MenuSection
          key={category}
          categoryTitle={category}
          items={menuData[category]}
        />
      ))}
    </div>
  );
}

export default App;
