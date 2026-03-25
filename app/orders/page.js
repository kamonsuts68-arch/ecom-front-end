"use client";

import { useEffect, useState } from "react";
import { fetchData, deleteData } from "../../lib/api";
import Table from "../../components/Table";
import Button from "../../components/Button";
import { Card } from "../../components/UI";

export default function OrdersPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    try {
      const res = await fetchData("/orders");
      setData(res);
    } catch (error) {
      console.error("Failed to load orders:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function handleDelete(id) {
    if (!confirm("Are you sure you want to delete this order?")) {
      return;
    }

    try {
      await deleteData(`/orders/${id}`);
      load();
    } catch (error) {
      alert("Failed to delete order: " + error.message);
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'PLACED':
        return 'text-blue-600 bg-blue-50';
      case 'COMPLETED':
        return 'text-green-600 bg-green-50';
      case 'CANCELLED':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex justify-center items-center h-64">
          <div className="text-xl text-secondary-600">Loading orders...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-secondary-900 mb-2">Orders</h1>
        <p className="text-secondary-600">View and manage customer orders</p>
      </div>

      {/* Orders Table */}
      <Card>
        <Table 
          columns={["id","customer_id","total","status","created_at","actions"]}
          data={data.map(item => ({
            ...item,
            total: `$${item.total}`,
            status: (
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>
                {item.status}
              </span>
            ),
            created_at: new Date(item.created_at).toLocaleDateString(),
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