import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'

const TransactionsPage = () => {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 flex flex-col md:ml-[260px] max-w-[1440px] w-full">
        <Topbar />
        <div className="p-lg md:p-margin-desktop flex-1">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-md mb-lg">
            <div>
              <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">Transactions</h2>
              <p className="font-body-sm text-body-sm text-secondary mt-1">Manage and track your recent financial activities.</p>
            </div>
            <div className="flex items-center gap-sm w-full sm:w-auto">
              <button className="flex-1 sm:flex-none flex items-center justify-center gap-xs px-md py-sm bg-surface-container-lowest border border-outline-variant rounded-lg text-body-sm font-medium hover:bg-surface-container-low transition-colors text-on-surface">
                <span className="material-symbols-outlined text-[18px]">filter_list</span> Filter
              </button>
              <button className="flex-1 sm:flex-none flex items-center justify-center gap-xs px-md py-sm bg-surface-container-lowest border border-outline-variant rounded-lg text-body-sm font-medium hover:bg-surface-container-low transition-colors text-on-surface">
                <span className="material-symbols-outlined text-[18px]">download</span> Export
              </button>
            </div>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-soft overflow-hidden flex flex-col">
            <div className="p-md border-b border-outline-variant flex flex-col sm:flex-row gap-md justify-between bg-surface-bright">
              <div className="relative flex-1 max-w-md">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-secondary text-[18px]">search</span>
                <input className="w-full pl-10 pr-4 py-2 bg-surface border border-outline-variant rounded-lg text-body-sm focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 transition-all outline-none" placeholder="Search transactions..." type="text" />
              </div>
              <select className="bg-surface border border-outline-variant rounded-lg px-4 py-2 text-body-sm text-on-surface focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 outline-none w-full sm:w-48">
                <option value="all">All Categories</option>
                <option value="software">Software</option>
                <option value="travel">Travel</option>
                <option value="office">Office Supplies</option>
              </select>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-low border-b border-outline-variant text-secondary font-label-md text-label-md">
                    <th className="p-md font-medium">Date</th>
                    <th className="p-md font-medium">Description</th>
                    <th className="p-md font-medium">Category</th>
                    <th className="p-md font-medium">Payment Method</th>
                    <th className="p-md font-medium text-right">Amount</th>
                    <th className="p-md font-medium">Status</th>
                    <th className="p-md font-medium text-center w-12"></th>
                  </tr>
                </thead>
                <tbody className="text-body-sm divide-y divide-outline-variant">
                  <tr className="hover:bg-surface-container-lowest/50 transition-colors group cursor-pointer">
                    <td className="p-md whitespace-nowrap text-on-surface-variant">Oct 24, 2023</td>
                    <td className="p-md text-on-surface font-medium">Figma Pro Subscription</td>
                    <td className="p-md text-on-surface-variant">Software</td>
                    <td className="p-md text-on-surface-variant flex items-center gap-xs">
                      <span className="material-symbols-outlined text-[16px] text-secondary">credit_card</span>
                      **** 4242
                    </td>
                    <td className="p-md text-right font-medium text-on-surface">-$15.00</td>
                    <td className="p-md">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[12px] font-medium bg-emerald-100 text-emerald-700">Completed</span>
                    </td>
                    <td className="p-md text-center">
                      <button className="text-secondary opacity-0 group-hover:opacity-100 hover:text-on-surface transition-all p-1 rounded hover:bg-surface-container">
                        <span className="material-symbols-outlined text-[20px]">more_vert</span>
                      </button>
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-lowest/50 transition-colors group cursor-pointer">
                    <td className="p-md whitespace-nowrap text-on-surface-variant">Oct 23, 2023</td>
                    <td className="p-md text-on-surface font-medium">AWS Hosting</td>
                    <td className="p-md text-on-surface-variant">Infrastructure</td>
                    <td className="p-md text-on-surface-variant flex items-center gap-xs">
                      <span className="material-symbols-outlined text-[16px] text-secondary">account_balance</span>
                      Bank Transfer
                    </td>
                    <td className="p-md text-right font-medium text-on-surface">-$1,240.50</td>
                    <td className="p-md">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[12px] font-medium bg-emerald-100 text-emerald-700">Completed</span>
                    </td>
                    <td className="p-md text-center">
                      <button className="text-secondary opacity-0 group-hover:opacity-100 hover:text-on-surface transition-all p-1 rounded hover:bg-surface-container">
                        <span className="material-symbols-outlined text-[20px]">more_vert</span>
                      </button>
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-lowest/50 transition-colors group cursor-pointer">
                    <td className="p-md whitespace-nowrap text-on-surface-variant">Oct 21, 2023</td>
                    <td className="p-md text-on-surface font-medium">Q4 Marketing Campaign</td>
                    <td className="p-md text-on-surface-variant">Marketing</td>
                    <td className="p-md text-on-surface-variant flex items-center gap-xs">
                      <span className="material-symbols-outlined text-[16px] text-secondary">credit_card</span>
                      **** 8891
                    </td>
                    <td className="p-md text-right font-medium text-on-surface">-$3,500.00</td>
                    <td className="p-md">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[12px] font-medium bg-gray-100 text-gray-700">Pending</span>
                    </td>
                    <td className="p-md text-center">
                      <button className="text-secondary opacity-0 group-hover:opacity-100 hover:text-on-surface transition-all p-1 rounded hover:bg-surface-container">
                        <span className="material-symbols-outlined text-[20px]">more_vert</span>
                      </button>
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-lowest/50 transition-colors group cursor-pointer">
                    <td className="p-md whitespace-nowrap text-on-surface-variant">Oct 20, 2023</td>
                    <td className="p-md text-on-surface font-medium">Client Retainer - Acme Corp</td>
                    <td className="p-md text-on-surface-variant">Revenue</td>
                    <td className="p-md text-on-surface-variant flex items-center gap-xs">
                      <span className="material-symbols-outlined text-[16px] text-secondary">account_balance</span>
                      Wire Transfer
                    </td>
                    <td className="p-md text-right font-medium text-primary-container">+$5,000.00</td>
                    <td className="p-md">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[12px] font-medium bg-emerald-100 text-emerald-700">Completed</span>
                    </td>
                    <td className="p-md text-center">
                      <button className="text-secondary opacity-0 group-hover:opacity-100 hover:text-on-surface transition-all p-1 rounded hover:bg-surface-container">
                        <span className="material-symbols-outlined text-[20px]">more_vert</span>
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="p-md border-t border-outline-variant bg-surface-bright flex items-center justify-between">
              <p className="font-body-sm text-body-sm text-secondary hidden sm:block">Showing <span className="font-medium text-on-surface">1</span> to <span className="font-medium text-on-surface">10</span> of <span className="font-medium text-on-surface">97</span> results</p>
              <div className="flex items-center gap-sm w-full sm:w-auto justify-between sm:justify-end">
                <button className="px-3 py-1.5 border border-outline-variant rounded-md text-body-sm text-on-surface hover:bg-surface-container-low transition-colors disabled:opacity-50 disabled:cursor-not-allowed">Previous</button>
                <div className="flex items-center gap-1 hidden sm:flex">
                  <button className="w-8 h-8 flex items-center justify-center rounded-md bg-secondary-container text-on-secondary-container font-medium text-body-sm">1</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-surface-container text-secondary text-body-sm transition-colors">2</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-surface-container text-secondary text-body-sm transition-colors">3</button>
                  <span className="text-secondary text-body-sm px-1">...</span>
                  <button className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-surface-container text-secondary text-body-sm transition-colors">10</button>
                </div>
                <button className="px-3 py-1.5 border border-outline-variant rounded-md text-body-sm text-on-surface hover:bg-surface-container-low transition-colors">Next</button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default TransactionsPage
