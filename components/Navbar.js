"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
  const path = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const linkClass = (href) =>
    `relative px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
      path === href
        ? "bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-lg transform scale-105"
        : "text-secondary-900 hover:text-primary-600 hover:bg-primary-50"
    }`;

  const navigation = [
    { 
      href: "/", 
      label: "Dashboard", 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V3h-8v10zm0 8h8v-6h-8v6z" />
        </svg>
      )
    },
    { 
      href: "/customers", 
      label: "Customers", 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0110-7h6a2 2 0 012 2v1a2 2 0 01-2 2H3a2 2 0 01-2-2v-1a6 6 0 0110 7h6a4 4 0 110-5.292M15 21h3" />
        </svg>
      )
    },
    { 
      href: "/products", 
      label: "Products", 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4M6 7l8 4 8-4m-8 6l8 4 8-4m-8 6l8 4 8-4" />
        </svg>
      )
    },
    { 
      href: "/orders", 
      label: "Orders", 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M8 21h8m-4-4v4m0-4v4" />
        </svg>
      )
    },
    { 
      href: "/orders/create", 
      label: "Create Order", 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      )
    },
  ];

  return (
    <nav className="bg-white border-b border-secondary-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg">
              E
            </div>
            <div>
              <h1 className="text-xl font-bold text-secondary-900">ECommerce</h1>
              <p className="text-xs text-secondary-500">Dashboard</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} className={linkClass(item.href)}>
                <span className="flex items-center space-x-2">
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </span>
                {path === item.href && (
                  <div className="absolute inset-x-0 -bottom-px h-0.5 bg-gradient-to-r from-primary-600 to-primary-700 rounded-full" />
                )}
              </Link>
            ))}
          </div>

          {/* User Profile Section */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="relative">
              <button className="flex items-center space-x-2 text-secondary-600 hover:text-primary-600 transition-colors">
                <div className="w-8 h-8 bg-gradient-to-r from-accent-500 to-primary-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                  A
                </div>
                <span className="text-sm font-medium">Admin</span>
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-xl text-secondary-600 hover:text-primary-600 hover:bg-primary-50 transition-colors"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2 border-t border-secondary-200 mt-4 pt-4">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={linkClass(item.href)}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span className="flex items-center space-x-2">
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </span>
              </Link>
            ))}
            <div className="pt-4 border-t border-secondary-200">
              <div className="flex items-center space-x-2 text-secondary-600">
                <div className="w-8 h-8 bg-gradient-to-r from-accent-500 to-primary-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                  A
                </div>
                <span className="text-sm font-medium">Admin</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}