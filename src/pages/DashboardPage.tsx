import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'

const DashboardPage = () => {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 md:ml-[260px] flex flex-col min-h-screen">
        <Topbar />
        <main className="flex-1 p-gutter max-w-[1440px] mx-auto w-full">
          <div className="mb-lg flex justify-between items-end">
            <div>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">Overview</h2>
              <p className="font-body-sm text-body-sm text-secondary mt-xs">Welcome back! Here's your financial summary.</p>
            </div>
            <div className="flex gap-sm">
              <select className="bg-surface-container-lowest border border-outline-variant rounded-lg px-md py-sm font-label-md text-label-md text-on-surface focus:ring-2 focus:ring-primary-container/20 outline-none">
                <option>This Month</option>
                <option>Last Month</option>
                <option>This Year</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter mb-xl">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-lg shadow-soft hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-md">
                <p className="font-label-md text-label-md text-secondary">Total Balance</p>
                <span className="material-symbols-outlined text-secondary text-[20px]">account_balance_wallet</span>
              </div>
              <h3 className="font-display-lg text-display-lg text-on-surface mb-sm">$24,562.00</h3>
              <div className="flex items-center gap-xs">
                <span className="material-symbols-outlined text-[#10b981] text-[16px]">trending_up</span>
                <span className="font-label-sm text-label-sm text-[#10b981]">+2.5%</span>
                <span className="font-label-sm text-label-sm text-secondary ml-xs">vs last month</span>
              </div>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-lg shadow-soft hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-md">
                <p className="font-label-md text-label-md text-secondary">Income</p>
                <span className="material-symbols-outlined text-secondary text-[20px]">arrow_downward</span>
              </div>
              <h3 className="font-display-lg text-display-lg text-on-surface mb-sm">$8,240.50</h3>
              <div className="flex items-center gap-xs">
                <span className="material-symbols-outlined text-[#10b981] text-[16px]">trending_up</span>
                <span className="font-label-sm text-label-sm text-[#10b981]">+14%</span>
                <span className="font-label-sm text-label-sm text-secondary ml-xs">vs last month</span>
              </div>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-lg shadow-soft hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-md">
                <p className="font-label-md text-label-md text-secondary">Expenses</p>
                <span className="material-symbols-outlined text-secondary text-[20px]">arrow_upward</span>
              </div>
              <h3 className="font-display-lg text-display-lg text-on-surface mb-sm">$3,842.10</h3>
              <div className="flex items-center gap-xs">
                <span className="material-symbols-outlined text-[#ef4444] text-[16px]">trending_up</span>
                <span className="font-label-sm text-label-sm text-[#ef4444]">+5.2%</span>
                <span className="font-label-sm text-label-sm text-secondary ml-xs">vs last month</span>
              </div>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-lg shadow-soft hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-md">
                <p className="font-label-md text-label-md text-secondary">Savings</p>
                <span className="material-symbols-outlined text-secondary text-[20px]">savings</span>
              </div>
              <h3 className="font-display-lg text-display-lg text-on-surface mb-sm">$4,398.40</h3>
              <div className="flex items-center gap-xs">
                <span className="material-symbols-outlined text-[#10b981] text-[16px]">trending_up</span>
                <span className="font-label-sm text-label-sm text-[#10b981]">+12.1%</span>
                <span className="font-label-sm text-label-sm text-secondary ml-xs">vs last month</span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
            <div className="lg:col-span-2 bg-surface-container-lowest border border-outline-variant rounded-xl p-lg shadow-soft">
              <div className="flex justify-between items-center mb-xl">
                <h3 className="font-headline-md text-headline-md text-on-surface">Cash Flow</h3>
                <button className="text-secondary hover:text-primary transition-colors">
                  <span className="material-symbols-outlined">more_horiz</span>
                </button>
              </div>
              <div className="relative h-64 w-full flex items-end overflow-hidden mt-md">
                <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-secondary font-label-sm text-label-sm py-4">
                  <span>$10k</span>
                  <span>$5k</span>
                  <span>$0</span>
                </div>
                <div className="absolute left-8 right-0 top-0 h-full flex flex-col justify-between py-4 z-0">
                  <div className="border-b border-outline-variant/30 w-full h-[1px]"></div>
                  <div className="border-b border-outline-variant/30 w-full h-[1px]"></div>
                  <div className="border-b border-outline-variant/30 w-full h-[1px]"></div>
                </div>
                <div className="ml-8 w-full h-[80%] relative z-10 bg-gradient-to-b from-primary-container/20 to-transparent rounded-t-lg border-t-2 border-primary-container" style={{ clipPath: 'polygon(0 80%, 10% 60%, 20% 70%, 30% 40%, 40% 50%, 50% 20%, 60% 40%, 70% 30%, 80% 50%, 90% 10%, 100% 30%, 100% 100%, 0 100%)' }}></div>
                <div className="absolute bottom-[-24px] left-8 right-0 flex justify-between text-secondary font-label-sm text-label-sm">
                  <span>Jan</span>
                  <span>Feb</span>
                  <span>Mar</span>
                  <span>Apr</span>
                  <span>May</span>
                  <span>Jun</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-gutter">
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-lg shadow-soft">
                <h3 className="font-headline-md text-headline-md text-on-surface mb-md">Top Expenses</h3>
                <div className="flex flex-col gap-md">
                  <div>
                    <div className="flex justify-between items-end mb-xs">
                      <span className="font-label-md text-label-md text-on-surface">Housing</span>
                      <span className="font-label-md text-label-md text-secondary">$1,500</span>
                    </div>
                    <div className="w-full bg-surface-container h-2 rounded-full overflow-hidden">
                      <div className="bg-primary-container h-full rounded-full" style={{ width: '65%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between items-end mb-xs">
                      <span className="font-label-md text-label-md text-on-surface">Food & Dining</span>
                      <span className="font-label-md text-label-md text-secondary">$650</span>
                    </div>
                    <div className="w-full bg-surface-container h-2 rounded-full overflow-hidden">
                      <div className="bg-blue-500 h-full rounded-full" style={{ width: '35%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between items-end mb-xs">
                      <span className="font-label-md text-label-md text-on-surface">Transportation</span>
                      <span className="font-label-md text-label-md text-secondary">$320</span>
                    </div>
                    <div className="w-full bg-surface-container h-2 rounded-full overflow-hidden">
                      <div className="bg-amber-500 h-full rounded-full" style={{ width: '15%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-lg shadow-soft flex-1">
                <div className="flex justify-between items-center mb-md">
                  <h3 className="font-headline-md text-headline-md text-on-surface">Recent Activity</h3>
                  <a className="font-label-md text-label-md text-primary hover:underline" href="/transactions">View All</a>
                </div>
                <div className="flex flex-col gap-md">
                  <div className="flex items-center justify-between group cursor-pointer">
                    <div className="flex items-center gap-md">
                      <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary-container group-hover:text-on-primary transition-colors">
                        <span className="material-symbols-outlined text-[20px]">shopping_cart</span>
                      </div>
                      <div>
                        <p className="font-body-sm text-body-sm text-on-surface font-medium">Whole Foods Market</p>
                        <p className="font-label-sm text-label-sm text-secondary">Groceries • Today, 2:45 PM</p>
                      </div>
                    </div>
                    <span className="font-body-sm text-body-sm text-on-surface font-medium">-$124.50</span>
                  </div>
                  <div className="flex items-center justify-between group cursor-pointer">
                    <div className="flex items-center gap-md">
                      <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 transition-colors">
                        <span className="material-symbols-outlined text-[20px]">work</span>
                      </div>
                      <div>
                        <p className="font-body-sm text-body-sm text-on-surface font-medium">TechCorp Inc.</p>
                        <p className="font-label-sm text-label-sm text-secondary">Salary • Yesterday</p>
                      </div>
                    </div>
                    <span className="font-body-sm text-body-sm text-[#10b981] font-medium">+$4,120.00</span>
                  </div>
                  <div className="flex items-center justify-between group cursor-pointer">
                    <div className="flex items-center gap-md">
                      <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary-container group-hover:text-on-primary transition-colors">
                        <span className="material-symbols-outlined text-[20px]">directions_car</span>
                      </div>
                      <div>
                        <p className="font-body-sm text-body-sm text-on-surface font-medium">Uber</p>
                        <p className="font-label-sm text-label-sm text-secondary">Transport • Oct 12</p>
                      </div>
                    </div>
                    <span className="font-body-sm text-body-sm text-on-surface font-medium">-$24.10</span>
                  </div>
                  <div className="flex items-center justify-between group cursor-pointer">
                    <div className="flex items-center gap-md">
                      <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary-container group-hover:text-on-primary transition-colors">
                        <span className="material-symbols-outlined text-[20px]">subscriptions</span>
                      </div>
                      <div>
                        <p className="font-body-sm text-body-sm text-on-surface font-medium">Netflix</p>
                        <p className="font-label-sm text-label-sm text-secondary">Entertainment • Oct 10</p>
                      </div>
                    </div>
                    <span className="font-body-sm text-body-sm text-on-surface font-medium">-$15.99</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default DashboardPage
