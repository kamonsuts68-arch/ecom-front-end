"use client";

import { useEffect, useState } from "react";
import { fetchData, postData } from "../../lib/api";
import Table from "../../components/Table";
import { Button, Input } from "../../components/UI";

export default function ProductsPage() {
  const [data, setData] = useState([]);
  const [form, setForm] = useState({ name:"", price:"", stock:"" });

  async function load() {
    const res = await fetchData("/products");
    setData(res);
  }

  useEffect(() => { load(); }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    await postData("/products", form);
    setForm({ name:"", price:"", stock:"" });
    load();
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Products</h1>

      <div className="border rounded-xl p-4 shadow-sm bg-white">
        <form onSubmit={handleSubmit} className="grid grid-cols-4 gap-3">
          <Input placeholder="Name" value={form.name}
            onChange={e=>setForm({...form,name:e.target.value})}/>
          <Input placeholder="Price" value={form.price}
            onChange={e=>setForm({...form,price:e.target.value})}/>
          <Input placeholder="Stock" value={form.stock}
            onChange={e=>setForm({...form,stock:e.target.value})}/>
          <Button>Add</Button>
        </form>
      </div>

      <Table columns={["id","name","price","stock"]} data={data} />
    </div>
  );
}