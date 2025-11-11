import React from "react";

function MenuItem({ name, price, isSpecial }) {
  return (
    <li style={{ fontSize: "18px", margin: "8px 0" }}>
      {name} {isSpecial && "🔥"} — ₹{price}
    </li>
  );
}

export default MenuItem;