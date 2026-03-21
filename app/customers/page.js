"use client";

import { useEffect, useState } from "react";
import { fetchData, postData } from "../../lib/api";
import Table from "../../components/Table";
import { Button, Input } from "../../components/UI";

export default function CustomersPage() {
  const [data, setData] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  async function load() {
    const res = await fetchData("/customers");
    setData(res);
  }

  useEffect(() => { load(); }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    await postData("/customers", { name, email });
    setName("");
    setEmail("");
    load();
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Customers</h1>

      {/* Card */}
      <div className="border rounded-xl p-4 shadow-sm bg-white">
        <form onSubmit={handleSubmit} className="grid grid-cols-3 gap-3">
          <Input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
          <Input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <Button>Add</Button>
        </form>
      </div>

      <Table columns={["id","name","email"]} data={data} />
    </div>
  );
}