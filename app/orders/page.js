"use client";

import { useEffect, useState } from "react";
import { fetchData } from "../../lib/api";
import Table from "../../components/Table";

export default function OrdersPage() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchData("/orders").then(setData);
  }, []);

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Orders</h1>

      <Table columns={["id","customer_id","total","status"]} data={data} />
    </div>
  );
}