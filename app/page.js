export default function Home() {
  return (
    <div className="max-w-4xl mx-auto grid grid-cols-3 gap-4">
      <div className="p-6 border rounded-xl shadow-sm bg-white">
        <h2 className="text-lg font-semibold">Customers</h2>
        <p className="text-gray-500">Manage users</p>
      </div>

      <div className="p-6 border rounded-xl shadow-sm bg-white">
        <h2 className="text-lg font-semibold">Products</h2>
        <p className="text-gray-500">Manage inventory</p>
      </div>

      <div className="p-6 border rounded-xl shadow-sm bg-white">
        <h2 className="text-lg font-semibold">Orders</h2>
        <p className="text-gray-500">Track orders</p>
      </div>
    </div>
  );
}