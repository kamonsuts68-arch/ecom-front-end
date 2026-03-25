"use client";

import { useEffect, useState } from "react";
import { fetchData, postData, deleteData } from "../../lib/api";
import Table from "../../components/Table";
import Button from "../../components/Button";
import { Input } from "../../components/Input";
import { Card } from "../../components/UI";

export default function ProductsPage() {
  const [data, setData] = useState([]);
  const [form, setForm] = useState({ name:"", price:"", stock:"" });
  const [loading, setLoading] = useState(false);

  async function load() {
    try {
      const res = await fetchData("/products");
      setData(res);
    } catch (error) {
      console.error("Failed to load products:", error);
    }
  }

  useEffect(() => { load(); }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.name || !form.price || !form.stock) {
      alert("Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      await postData("/products", {
        name: form.name,
        price: Number(form.price),
        stock: Number(form.stock)
      });
      setForm({ name:"", price:"", stock:"" });
      load();
    } catch (error) {
      alert("Failed to add product: " + error.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    if (!confirm("Are you sure you want to delete this product?")) {
      return;
    }

    try {
      await deleteData(`/products/${id}`);
      load();
    } catch (error) {
      alert("Failed to delete product: " + error.message);
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-secondary-900 mb-2">Products</h1>
        <p className="text-secondary-600">Manage your product inventory</p>
      </div>

      {/* Add Product Form */}
      <Card title="Add New Product" className="mb-8">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Input 
            placeholder="Product Name" 
            value={form.name}
            onChange={e=>setForm({...form,name:e.target.value})}
            required
          />
          <Input 
            placeholder="Price" 
            value={form.price}
            onChange={e=>setForm({...form,price:e.target.value})}
            type="number"
            min="0"
            step="0.01"
            required
          />
          <Input 
            placeholder="Stock" 
            value={form.stock}
            onChange={e=>setForm({...form,stock:e.target.value})}
            type="number"
            min="0"
            required
          />
          <Button 
            type="submit"
            loading={loading}
            disabled={!form.name || !form.price || !form.stock}
          >
            Add Product
          </Button>
        </form>
      </Card>

      {/* Products Table */}
      <Card>
        <Table 
          columns={["id","name","price","stock","actions"]}
          data={data.map(item => ({
            ...item,
            price: `$${item.price}`,
            actions: (
              <Button
                variant="danger"
                size="sm"
                onClick={() => handleDelete(item.id)}
              >
                Delete
              </Button>
            )
          }))}
        />
      </Card>
    </div>
  );
}