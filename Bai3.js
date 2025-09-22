import React, { useState } from 'react';

function Cart() {
    const [items, setItems] = useState([product]);
    const [product] = useState(`
        Sách - 10000đ,
         Bút - 5000đ,
        Vở - 70000đ
    `);

    const addItem = (item) => {
        setItems([...items, item]);
        setInput("");
    };

    return (
        <div>
            <h2>Giỏ hàng</h2>
            <button onClick={() => addItem(product)}>Thêm vào giỏ </button>
            <ul>
                {items.map((item, index) => (
                    <li key={index}>{item}{" "}
                    </li>
                ))}
            </ul>
        </div>
    )
}
