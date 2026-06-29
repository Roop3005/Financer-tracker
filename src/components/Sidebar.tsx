import { Link, useLocation } from 'react-router-dom'

const Sidebar = () => {
  const location = useLocation()
  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: 'dashboard' },
    { path: '/transactions', label: 'Transactions', icon: 'receipt_long' },
    { path: '/categories', label: 'Categories', icon: 'category' },
    { path: '/analytics', label: 'Analytics', icon: 'insights' },
    { path: '/settings', label: 'Settings', icon: 'settings' },
  ]

  return (
    <nav className="hidden md:flex flex-col h-full p-xl gap-lg bg-surface border-r border-outline-variant shadow-sm fixed left-0 top-0 w-[260px] z-50">
      <div className="mb-2xl">
        <div className="flex items-center gap-md mb-xs">
          <span className="material-symbols-outlined text-primary-container text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>account_balance_wallet</span>
          <h1 className="font-headline-md text-headline-md font-semibold text-on-surface">ExpensePro</h1>
        </div>
        <p className="font-body-sm text-body-sm text-secondary">Financial Management</p>
      </div>
      <Link to="/add-expense" className="w-full bg-primary-container text-on-primary py-lg px-lg rounded-lg font-label-md text-label-md flex items-center justify-center gap-md mb-xl hover:bg-surface-tint transition-colors shadow-soft">
        <span className="material-symbols-outlined text-2xl">add</span>
        Add Expense
      </Link>
      <div className="flex-1 flex flex-col gap-md">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-md px-lg py-lg rounded-lg font-body-md text-body-md transition-all duration-200 ${
                isActive
                  ? 'bg-secondary-container text-on-secondary-container'
                  : 'text-secondary hover:bg-surface-container-high'
              }`}
            >
              <span className="material-symbols-outlined text-2xl">{item.icon}</span>
              {item.label}
            </Link>
          )
        })}
      </div>
      <div className="mt-auto pt-xl border-t border-outline-variant">
        <Link to="/" className="flex items-center gap-md text-secondary hover:bg-surface-container-low px-lg py-lg rounded-lg transition-colors font-body-md text-body-md">
          <span className="material-symbols-outlined text-2xl">logout</span>
          Logout
        </Link>
      </div>
    </nav>
  )
}

export default Sidebar
