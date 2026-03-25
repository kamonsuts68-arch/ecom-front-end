import Button from "@/components/Button";

export default function Home() {
  const stats = [
    {
      title: "Total Revenue",
      value: "$54,239",
      change: "+12.5%",
      changeType: "positive",
      icon: "💰",
      color: "primary"
    },
    {
      title: "Active Users",
      value: "1,423",
      change: "+8.2%",
      changeType: "positive", 
      icon: "👥",
      color: "accent"
    },
    {
      title: "Conversion Rate",
      value: "3.24%",
      change: "-2.1%",
      changeType: "negative",
      icon: "📈",
      color: "warning"
    }
  ];

  const features = [
    {
      icon: "👥",
      title: "Customers",
      description: "Manage user accounts, preferences, and support tickets",
      href: "/customers",
      gradient: "from-blue-500 to-cyan-600"
    },
    {
      icon: "📦", 
      title: "Products",
      description: "Track inventory, pricing, and product performance",
      href: "/products",
      gradient: "from-purple-500 to-pink-600"
    },
    {
      icon: "🛒",
      title: "Orders", 
      description: "Monitor orders, shipping, and customer satisfaction",
      href: "/orders",
      gradient: "from-green-500 to-emerald-600"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-50 via-white to-primary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold text-secondary-900 mb-2">
            Welcome back, Admin
          </h1>
          <p className="text-lg text-secondary-600">
            Here's what's happening with your ecommerce store today
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-secondary-100"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${stat.gradient} flex items-center justify-center text-2xl`}>
                  {stat.icon}
                </div>
                <span className={`text-sm font-semibold ${
                  stat.changeType === 'positive' ? 'text-success-600' : 'text-error-600'
                }`}>
                  {stat.change}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-secondary-900 mb-1">
                {stat.value}
              </h3>
              <p className="text-sm text-secondary-600">
                {stat.title}
              </p>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-secondary-900 mb-6">Quick Actions</h2>
          <div className="flex flex-wrap gap-4">
            <Button variant="primary" size="lg">
              Create New Order
            </Button>
            <Button variant="secondary" size="lg">
              Add Product
            </Button>
            <Button variant="outline" size="lg">
              View Reports
            </Button>
          </div>
        </div>

        {/* Feature Cards */}
        <div>
          <h2 className="text-2xl font-bold text-secondary-900 mb-6">Management</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-secondary-100"
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                <div className="relative p-8">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.gradient} flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-secondary-900 mb-3 group-hover:text-primary-700 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-secondary-600 mb-6 leading-relaxed">
                    {feature.description}
                  </p>
                  <Button 
                    variant="outline" 
                    className="group-hover:bg-primary-50 group-hover:border-primary-300 group-hover:text-primary-700 transition-all duration-300"
                  >
                    Manage {feature.title}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mt-8">
          <h2 className="text-2xl font-bold text-secondary-900 mb-6">Recent Activity</h2>
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-secondary-100">
            <div className="space-y-4">
              {[
                { icon: "🛒", text: "New order #1234 received", time: "2 minutes ago" },
                { icon: "👤", text: "New customer registration", time: "15 minutes ago" },
                { icon: "📦", text: "Product 'Wireless Headphones' low in stock", time: "1 hour ago" },
                { icon: "✅", text: "Order #1230 marked as delivered", time: "3 hours ago" }
              ].map((activity, index) => (
                <div key={index} className="flex items-center justify-between py-3 border-b border-secondary-100 last:border-0">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{activity.icon}</span>
                    <span className="text-secondary-700">{activity.text}</span>
                  </div>
                  <span className="text-sm text-secondary-500">{activity.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}