"use client";

import { useEffect, useState } from "react";
import { fetchData, postData } from "../../../lib/api";
import Button from "../../../components/Button";
import { Input } from "../../../components/Input";
import { Card } from "../../../components/UI";

export default function CreateOrderPage() {
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [customerId, setCustomerId] = useState("");
  const [items, setItems] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchData("/customers").then(setCustomers);
    fetchData("/products").then(setProducts);
  }, []);

  function addItem() {
    setItems([...items, { product_id: "", quantity: 1 }]);
  }

  function removeItem(i) {
    setItems(items.filter((_, index) => index !== i));
  }

  function updateItem(i, key, value) {
    const newItems = [...items];
    newItems[i][key] = value;
    setItems(newItems);
  }

  async function submit() {
    if (!customerId) {
      alert("Please select a customer");
      return;
    }
    
    if (items.length === 0) {
      alert("Please add at least one item");
      return;
    }

    const validItems = items.filter(item => item.product_id && item.quantity > 0);
    
    if (validItems.length !== items.length) {
      alert("Please select products and quantities for all items");
      return;
    }

    setIsSubmitting(true);
    try {
      await postData("/orders", {
        customer_id: Number(customerId),
        items: validItems.map(i => ({
          product_id: Number(i.product_id),
          quantity: Number(i.quantity)
        }))
      });
      alert("Order created successfully!");
      // Reset form
      setCustomerId("");
      setItems([]);
    } catch (error) {
      alert("Error creating order. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  const getTotal = () => {
    return items.reduce((total, item) => {
      const product = products.find(p => p.id === item.product_id);
      return total + (product ? product.price * item.quantity : 0);
    }, 0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-50 via-white to-primary-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-secondary-900 mb-2">Create New Order</h1>
          <p className="text-secondary-600">Add products and create a new customer order</p>
        </div>

        {/* Customer Selection */}
        <Card title="Select Customer" className="mb-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-2">
                Customer *
              </label>
              <select 
                value={customerId}
                onChange={e => setCustomerId(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-secondary-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 bg-white transition-all duration-200"
              >
                <option value="">Choose a customer...</option>
                {customers.map(c => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.email})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </Card>

        {/* Order Items */}
        <Card 
          title="Order Items" 
          subtitle="Add products to the order"
          className="mb-6"
        >
          <div className="space-y-4">
            {items.length === 0 ? (
              <div className="text-center py-8">
                <div className="text-6xl mb-4">🛒</div>
                <p className="text-secondary-500 mb-4">No items added yet</p>
                <Button 
                  onClick={addItem}
                  variant="primary"
                  size="lg"
                  className="mx-auto"
                >
                  + Add First Item
                </Button>
              </div>
            ) : (
              <>
                {items.map((item, i) => (
                  <div key={i} className="bg-secondary-50 rounded-xl p-4 border border-secondary-200">
                    <div className="flex items-center gap-4">
                      <div className="flex-1">
                        <label className="block text-sm font-medium text-secondary-700 mb-2">
                          Product
                        </label>
                        <select
                          value={item.product_id}
                          onChange={e => updateItem(i, "product_id", e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-secondary-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 bg-white transition-all duration-200"
                        >
                          <option value="">Select product...</option>
                          {products.map(p => (
                            <option key={p.id} value={p.id}>
                              {p.name} - ${p.price}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="w-32">
                        <label className="block text-sm font-medium text-secondary-700 mb-2">
                          Quantity
                        </label>
                        <Input
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={e => updateItem(i, "quantity", e.target.value)}
                          placeholder="Qty"
                        />
                      </div>

                      <div className="flex items-end">
                        <Button
                          onClick={() => removeItem(i)}
                          variant="danger"
                          size="sm"
                        >
                          Remove
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="flex justify-center pt-4">
                  <Button 
                    onClick={addItem}
                    variant="outline"
                    size="lg"
                  >
                    + Add Another Item
                  </Button>
                </div>
              </>
            )}
          </div>
        </Card>

        {/* Order Summary */}
        {items.length > 0 && (
          <Card title="Order Summary" className="mb-6">
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-secondary-200">
                <span className="text-secondary-600">Total Items:</span>
                <span className="font-semibold text-secondary-900">{items.length}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-secondary-200">
                <span className="text-secondary-600">Total Amount:</span>
                <span className="text-2xl font-bold text-primary-600">
                  ${getTotal().toFixed(2)}
                </span>
              </div>
            </div>
          </Card>
        )}

        {/* Submit Button */}
        <div className="flex justify-center">
          <Button
            onClick={submit}
            variant="primary"
            size="xl"
            loading={isSubmitting}
            disabled={!customerId || items.length === 0}
            className="px-12"
          >
            {isSubmitting ? 'Creating Order...' : 'Create Order'}
          </Button>
        </div>
      </div>
    </div>
  );
}