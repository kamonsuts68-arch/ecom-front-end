"use client";

import { useEffect, useState } from "react";
import { fetchData, postData, deleteData } from "../../lib/api";
import Table from "../../components/Table";
import Button from "../../components/Button";
import { Input } from "../../components/Input";
import { Card } from "../../components/UI";

export default function CustomersPage() {
  const [data, setData] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  async function load() {
    try {
      const res = await fetchData("/customers");
      setData(res);
    } catch (error) {
      console.error("Failed to load customers:", error);
    }
  }

  useEffect(() => { load(); }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name || !email) {
      alert("Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      await postData("/customers", { name, email });
      setName("");
      setEmail("");
      load();
    } catch (error) {
      alert("Failed to add customer: " + error.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    if (!confirm("Are you sure you want to delete this customer?")) {
      return;
    }

    try {
      await deleteData(`/customers/${id}`);
      load();
    } catch (error) {
      alert("Failed to delete customer: " + error.message);
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-secondary-900 mb-2">Customers</h1>
        <p className="text-secondary-600">Manage your customer database</p>
      </div>

      {/* Add Customer Form */}
      <Card title="Add New Customer" className="mb-8">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input 
            placeholder="Name" 
            value={name} 
            onChange={e=>setName(e.target.value)}
            required
          />
          <Input 
            placeholder="Email" 
            value={email} 
            onChange={e=>setEmail(e.target.value)}
            type="email"
            required
          />
          <Button 
            type="submit"
            loading={loading}
            disabled={!name || !email}
          >
            Add Customer
          </Button>
        </form>
      </Card>

      {/* Customers Table */}
      <Card>
        <Table 
          columns={["id","name","email","actions"]}
          data={data.map(item => ({
            ...item,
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