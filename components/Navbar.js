"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const path = usePathname();

  const linkClass = (href) =>
    `px-3 py-2 rounded-lg transition ${
      path === href
        ? "bg-white text-black"
        : "text-gray-300 hover:bg-gray-800 hover:text-white"
    }`;

  return (
    <nav className="bg-black p-4 flex gap-2">
      <Link href="/" className={linkClass("/")}>Dashboard</Link>
      <Link href="/customers" className={linkClass("/customers")}>Customers</Link>
      <Link href="/products" className={linkClass("/products")}>Products</Link>
      <Link href="/orders" className={linkClass("/orders")}>Orders</Link>
      <Link href="/orders/create" className={linkClass("/orders/create")}>Create Order</Link>
    </nav>
  );
}