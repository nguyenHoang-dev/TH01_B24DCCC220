import React, { useState } from 'react';


function ColorBox({color}) {
  return (
    <div
      style={{
        width: "100px",
        height: "100px",
        backgroundColor: color,
        margin: "10px",
        border: "1px solid black"
      }}
    ></div>
  )
}

function SellectColor() {
    const [color, setColor] = useState(0);
    return (
        <div>
           <button onClick={() => setColor()}>Đỏ</button>
           <button onClick={() => setColor()}>Xanh lá</button>
           <button onClick={() => setColor()}>Vàng</button>
           
          <ColorBox color={color} />
        </div>
    );
 };
export default SellectColor;