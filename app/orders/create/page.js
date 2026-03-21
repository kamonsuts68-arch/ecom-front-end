"use client";

import { useEffect, useState } from "react";
import { fetchData, postData } from "../../../lib/api";

export default function CreateOrderPage() {
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [customerId, setCustomerId] = useState("");
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetchData("/customers").then(setCustomers);
    fetchData("/products").then(setProducts);
  }, []);

  function addItem() {
    setItems([...items, { product_id: "", quantity: 1 }]);
  }

  function updateItem(i, key, value) {
    const newItems = [...items];
    newItems[i][key] = value;
    setItems(newItems);
  }

  async function submit() {
    await postData("/orders", {
      customer_id: Number(customerId),
      items: items.map(i => ({
        product_id: Number(i.product_id),
        quantity: Number(i.quantity)
      }))
    });
    alert("Order created");
  }

  return (
    <div>
      <h1 className="text-xl font-bold">Create Order</h1>

      <select onChange={e=>setCustomerId(e.target.value)} className="border p-2 mt-4">
        <option>Select Customer</option>
        {customers.map(c => (
          <option key={c.id} value={c.id}>{c.name}</option>
        ))}
      </select>

      <button onClick={addItem} className="ml-2 bg-green-500 text-white px-2">
        Add Item
      </button>

      {items.map((item, i) => (
        <div key={i} className="flex gap-2 mt-2">
          <select onChange={e=>updateItem(i,"product_id",e.target.value)} className="border p-2">
            <option>Select Product</option>
            {products.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>

          <input type="number" value={item.quantity}
            onChange={e=>updateItem(i,"quantity",e.target.value)}
            className="border p-2"/>
        </div>
      ))}

      <button onClick={submit} className="mt-4 bg-blue-500 text-white px-4">
        Submit Order
      </button>
    </div>
  );
}