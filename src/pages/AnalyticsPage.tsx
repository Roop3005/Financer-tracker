import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'

const AnalyticsPage = () => {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="md:ml-[260px] flex flex-col min-h-screen">
        <Topbar />
        <main className="flex-grow p-gutter md:p-margin-desktop max-w-[1440px] mx-auto w-full">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-xl gap-md">
            <div>
              <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">Analytics Overview</h2>
              <p className="font-body-sm text-body-sm text-secondary mt-xs">Deep dive into your financial performance.</p>
            </div>
            <div className="flex items-center bg-surface-container-lowest border border-outline-variant rounded-lg p-xs">
              <button className="px-md py-sm font-label-md text-label-md bg-secondary-container text-on-secondary-container rounded-md">This Month</button>
              <button className="px-md py-sm font-label-md text-label-md text-secondary hover:bg-surface-container-low rounded-md transition-colors">Last Quarter</button>
              <button className="px-md py-sm font-label-md text-label-md text-secondary hover:bg-surface-container-low rounded-md transition-colors">YTD</button>
              <button className="px-sm py-sm text-secondary hover:bg-surface-container-low rounded-md transition-colors ml-sm flex items-center">
                <span className="material-symbols-outlined font-label-md text-label-md">calendar_today</span>
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
            <div className="lg:col-span-12 bg-surface-container-lowest rounded-xl border border-outline-variant shadow-soft p-lg">
              <div className="flex justify-between items-center mb-md">
                <h3 className="font-headline-md text-headline-md text-on-surface">Income vs Expense</h3>
                <button className="text-secondary hover:text-on-surface transition-colors">
                  <span className="material-symbols-outlined font-label-md text-label-md">more_horiz</span>
                </button>
              </div>
              <div className="w-full h-[300px] relative border-b border-l border-outline-variant flex items-end justify-between px-md pb-xs">
                <div className="absolute left-[-40px] h-full flex flex-col justify-between text-secondary font-label-sm text-label-sm py-md">
                  <span>$15k</span>
                  <span>$10k</span>
                  <span>$5k</span>
                  <span>$0</span>
                </div>
                <div className="absolute bottom-[-24px] w-full flex justify-between text-secondary font-label-sm text-label-sm px-md left-0">
                  <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
                </div>
                <div className="absolute inset-0 w-full h-full flex flex-col justify-between z-0 pointer-events-none border-b border-outline-variant">
                  <div className="w-full h-[1px] bg-outline-variant/30"></div>
                  <div className="w-full h-[1px] bg-outline-variant/30"></div>
                  <div className="w-full h-[1px] bg-outline-variant/30"></div>
                  <div className="w-full h-[1px] bg-outline-variant/30"></div>
                </div>
                <svg className="absolute inset-0 w-full h-full z-10" preserveAspectRatio="none" viewBox="0 0 100 100">
                  <path className="drop-shadow-sm" d="M0,80 L20,60 L40,40 L60,30 L80,50 L100,20" fill="none" stroke="#10b981" strokeWidth="2"></path>
                  <path d="M0,80 L20,60 L40,40 L60,30 L80,50 L100,20 L100,100 L0,100 Z" fill="url(#income-gradient)" opacity="0.2"></path>
                  <path className="drop-shadow-sm" d="M0,90 L20,85 L40,70 L60,75 L80,60 L100,65" fill="none" stroke="#555f6d" strokeDasharray="4" strokeWidth="2"></path>
                  <defs>
                    <linearGradient id="income-gradient" x1="0%" x2="0%" y1="0%" y2="100%">
                      <stop offset="0%" stopColor="#10b981"></stop>
                      <stop offset="100%" stopColor="transparent"></stop>
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <div className="flex items-center justify-center gap-md mt-xl">
                <div className="flex items-center gap-xs font-label-sm text-label-sm text-secondary">
                  <div className="w-2 h-2 rounded-full bg-primary-container"></div> Income
                </div>
                <div className="flex items-center gap-xs font-label-sm text-label-sm text-secondary">
                  <div className="w-2 h-2 rounded-full bg-secondary"></div> Expense
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 bg-surface-container-lowest rounded-xl border border-outline-variant shadow-soft p-lg flex flex-col justify-between">
              <div className="flex justify-between items-center mb-md">
                <h3 className="font-headline-md text-headline-md text-on-surface">Spending by Category</h3>
                <button className="text-secondary hover:text-on-surface transition-colors">
                  <span className="material-symbols-outlined font-label-md text-label-md">pie_chart</span>
                </button>
              </div>
              <div className="relative w-full h-[200px] flex items-center justify-center my-md">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" fill="transparent" r="40" stroke="#10b981" strokeDasharray="100 151.3" strokeDashoffset="0" strokeWidth="15"></circle>
                  <circle cx="50" cy="50" fill="transparent" r="40" stroke="#4edea3" strokeDasharray="75 176.3" strokeDashoffset="-100" strokeWidth="15"></circle>
                  <circle cx="50" cy="50" fill="transparent" r="40" stroke="#555f6d" strokeDasharray="40 211.3" strokeDashoffset="-175" strokeWidth="15"></circle>
                  <circle cx="50" cy="50" fill="transparent" r="40" stroke="#bdc7d8" strokeDasharray="36.3 215" strokeDashoffset="-215" strokeWidth="15"></circle>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-headline-md text-headline-md text-on-surface">$12,450</span>
                  <span className="font-label-sm text-label-sm text-secondary">Total Spend</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-sm mt-md">
                <div className="flex items-center justify-between font-label-sm text-label-sm bg-surface p-sm rounded-md border border-outline-variant/30">
                  <div className="flex items-center gap-xs"><div className="w-2 h-2 rounded-full bg-primary-container"></div> Software</div>
                  <span className="font-medium">40%</span>
                </div>
                <div className="flex items-center justify-between font-label-sm text-label-sm bg-surface p-sm rounded-md border border-outline-variant/30">
                  <div className="flex items-center gap-xs"><div className="w-2 h-2 rounded-full bg-inverse-primary"></div> Marketing</div>
                  <span className="font-medium">30%</span>
                </div>
                <div className="flex items-center justify-between font-label-sm text-label-sm bg-surface p-sm rounded-md border border-outline-variant/30">
                  <div className="flex items-center gap-xs"><div className="w-2 h-2 rounded-full bg-secondary"></div> Office</div>
                  <span className="font-medium">16%</span>
                </div>
                <div className="flex items-center justify-between font-label-sm text-label-sm bg-surface p-sm rounded-md border border-outline-variant/30">
                  <div className="flex items-center gap-xs"><div className="w-2 h-2 rounded-full bg-secondary-fixed-dim"></div> Other</div>
                  <span className="font-medium">14%</span>
                </div>
              </div>
            </div>
            <div className="lg:col-span-7 bg-surface-container-lowest rounded-xl border border-outline-variant shadow-soft p-lg flex flex-col">
              <div className="flex justify-between items-center mb-md">
                <h3 className="font-headline-md text-headline-md text-on-surface">Monthly Trend</h3>
                <div className="bg-gray-100 text-gray-700 px-sm py-xs rounded font-label-sm text-label-sm flex items-center gap-xs">
                  <span aria-hidden="true" className="material-symbols-outlined font-label-sm text-label-sm text-emerald-700">trending_up</span>
                  +12.5% vs Last Year
                </div>
              </div>
              <div className="flex-grow w-full relative flex items-end justify-between px-md pt-md pb-xl border-b border-outline-variant">
                <div className="w-[10%] h-[40%] bg-secondary rounded-t-sm hover:bg-secondary/80 transition-colors cursor-pointer group relative">
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-on-surface text-on-primary font-label-sm text-label-sm px-sm py-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">$4.2k</div>
                </div>
                <div className="w-[10%] h-[55%] bg-secondary rounded-t-sm hover:bg-secondary/80 transition-colors cursor-pointer group relative">
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-on-surface text-on-primary font-label-sm text-label-sm px-sm py-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">$5.8k</div>
                </div>
                <div className="w-[10%] h-[35%] bg-secondary rounded-t-sm hover:bg-secondary/80 transition-colors cursor-pointer group relative">
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-on-surface text-on-primary font-label-sm text-label-sm px-sm py-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">$3.6k</div>
                </div>
                <div className="w-[10%] h-[80%] bg-primary-container rounded-t-sm hover:bg-primary-container/80 transition-colors cursor-pointer group relative shadow-lg">
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-on-surface text-on-primary font-label-sm text-label-sm px-sm py-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">$8.4k</div>
                </div>
                <div className="w-[10%] h-[60%] bg-secondary rounded-t-sm hover:bg-secondary/80 transition-colors cursor-pointer group relative">
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-on-surface text-on-primary font-label-sm text-label-sm px-sm py-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">$6.3k</div>
                </div>
                <div className="w-[10%] h-[75%] bg-secondary rounded-t-sm hover:bg-secondary/80 transition-colors cursor-pointer group relative">
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-on-surface text-on-primary font-label-sm text-label-sm px-sm py-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">$7.9k</div>
                </div>
                <div className="absolute bottom-0 w-full flex justify-between text-secondary font-label-sm text-label-sm px-md left-0 transform translate-y-full pt-sm">
                  <span className="w-[10%] text-center">Jan</span>
                  <span className="w-[10%] text-center">Feb</span>
                  <span className="w-[10%] text-center">Mar</span>
                  <span className="w-[10%] text-center font-bold text-on-surface">Apr</span>
                  <span className="w-[10%] text-center">May</span>
                  <span className="w-[10%] text-center">Jun</span>
                </div>
              </div>
            </div>
            <div className="lg:col-span-12 bg-surface-container-lowest rounded-xl border border-outline-variant shadow-soft overflow-hidden">
              <div className="p-lg border-b border-outline-variant flex justify-between items-center bg-surface-bright">
                <h3 className="font-headline-md text-headline-md text-on-surface">Top Spending Entities</h3>
                <button className="font-label-md text-label-md text-primary hover:text-surface-tint transition-colors flex items-center gap-xs">
                  View All <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-surface border-b border-outline-variant text-secondary font-label-md text-label-md uppercase tracking-wider">
                      <th className="p-md font-medium">Entity / Vendor</th>
                      <th className="p-md font-medium">Category</th>
                      <th className="p-md font-medium text-right">Total Spend</th>
                      <th className="p-md font-medium text-right">Change (MoM)</th>
                    </tr>
                  </thead>
                  <tbody className="font-body-sm text-body-sm text-on-surface">
                    <tr className="border-b border-outline-variant/30 hover:bg-surface-container-low transition-colors">
                      <td className="p-md font-medium">AWS Cloud Services</td>
                      <td className="p-md text-secondary">Software & Hosting</td>
                      <td className="p-md text-right font-medium text-on-surface">$4,250.00</td>
                      <td className="p-md text-right">
                        <span className="inline-flex items-center text-red-700 bg-red-100 px-2 py-1 rounded font-label-sm text-label-sm">
                          <span className="material-symbols-outlined text-[14px] mr-1">trending_up</span> +5.2%
                        </span>
                      </td>
                    </tr>
                    <tr className="border-b border-outline-variant/30 hover:bg-surface-container-low transition-colors">
                      <td className="p-md font-medium">Google Ads</td>
                      <td className="p-md text-secondary">Marketing</td>
                      <td className="p-md text-right font-medium text-on-surface">$3,100.00</td>
                      <td className="p-md text-right">
                        <span className="inline-flex items-center text-emerald-700 bg-emerald-100 px-2 py-1 rounded font-label-sm text-label-sm">
                          <span className="material-symbols-outlined text-[14px] mr-1">trending_down</span> -2.1%
                        </span>
                      </td>
                    </tr>
                    <tr className="border-b border-outline-variant/30 hover:bg-surface-container-low transition-colors">
                      <td className="p-md font-medium">WeWork Subscriptions</td>
                      <td className="p-md text-secondary">Office Space</td>
                      <td className="p-md text-right font-medium text-on-surface">$1,800.00</td>
                      <td className="p-md text-right">
                        <span className="inline-flex items-center text-gray-700 bg-gray-100 px-2 py-1 rounded font-label-sm text-label-sm">
                          <span className="material-symbols-outlined text-[14px] mr-1">horizontal_rule</span> 0.0%
                        </span>
                      </td>
                    </tr>
                    <tr className="hover:bg-surface-container-low transition-colors">
                      <td className="p-md font-medium">Adobe Creative Cloud</td>
                      <td className="p-md text-secondary">Software Subscriptions</td>
                      <td className="p-md text-right font-medium text-on-surface">$850.00</td>
                      <td className="p-md text-right">
                        <span className="inline-flex items-center text-emerald-700 bg-emerald-100 px-2 py-1 rounded font-label-sm text-label-sm">
                          <span className="material-symbols-outlined text-[14px] mr-1">trending_down</span> -0.5%
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default AnalyticsPage
