import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'

const CategoriesPage = () => {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 flex flex-col md:ml-[260px] h-full overflow-hidden">
        <Topbar />
        <div className="flex-1 overflow-y-auto p-margin-mobile md:p-margin-desktop bg-background">
          <div className="max-w-[1440px] mx-auto">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-xl gap-md">
              <div>
                <h2 className="font-display-lg text-display-lg text-on-background">Categories</h2>
                <p className="font-body-md text-body-md text-on-surface-variant mt-sm">Manage your expense classifications.</p>
              </div>
              <button className="bg-primary hover:bg-surface-tint text-on-primary font-label-md text-label-md py-sm px-lg rounded-lg flex items-center gap-sm transition-colors shadow-soft">
                <span className="material-symbols-outlined">add</span>
                Add Category
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-gutter">
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-lg shadow-soft hover:border-primary-container transition-colors group relative cursor-pointer flex flex-col h-full">
                <div className="flex justify-between items-start mb-md">
                  <div className="w-12 h-12 rounded-lg bg-red-100 flex items-center justify-center">
                    <span className="material-symbols-outlined text-red-600">restaurant</span>
                  </div>
                  <button className="text-on-surface-variant hover:text-primary transition-colors p-1 rounded-full hover:bg-surface-container-low opacity-0 group-hover:opacity-100 focus:opacity-100">
                    <span className="material-symbols-outlined text-[20px]">edit</span>
                  </button>
                </div>
                <h3 className="font-headline-md text-headline-md text-on-surface mb-xs">Food & Dining</h3>
                <div className="mb-auto">
                  <span className="inline-block bg-error-container text-on-error-container font-label-sm text-label-sm px-2 py-1 rounded-full">Essential</span>
                </div>
                <div className="mt-xl border-t border-outline-variant pt-md flex justify-between items-end">
                  <div>
                    <p className="font-label-sm text-label-sm text-on-surface-variant mb-xs">Total Spent (This Month)</p>
                    <p className="font-headline-md text-headline-md text-on-surface font-bold">$845.20</p>
                  </div>
                  <div className="text-right">
                    <p className="font-label-sm text-label-sm text-on-surface-variant mb-xs">Transactions</p>
                    <p className="font-body-md text-body-md text-on-surface">32</p>
                  </div>
                </div>
              </div>
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-lg shadow-soft hover:border-primary-container transition-colors group relative cursor-pointer flex flex-col h-full">
                <div className="flex justify-between items-start mb-md">
                  <div className="w-12 h-12 rounded-lg bg-primary-container/20 flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary">home</span>
                  </div>
                  <button className="text-on-surface-variant hover:text-primary transition-colors p-1 rounded-full hover:bg-surface-container-low opacity-0 group-hover:opacity-100 focus:opacity-100">
                    <span className="material-symbols-outlined text-[20px]">edit</span>
                  </button>
                </div>
                <h3 className="font-headline-md text-headline-md text-on-surface mb-xs">Housing</h3>
                <div className="mb-auto">
                  <span className="inline-block bg-primary-container text-on-primary-container font-label-sm text-label-sm px-2 py-1 rounded-full">Fixed</span>
                </div>
                <div className="mt-xl border-t border-outline-variant pt-md flex justify-between items-end">
                  <div>
                    <p className="font-label-sm text-label-sm text-on-surface-variant mb-xs">Total Spent (This Month)</p>
                    <p className="font-headline-md text-headline-md text-on-surface font-bold">$2,100.00</p>
                  </div>
                  <div className="text-right">
                    <p className="font-label-sm text-label-sm text-on-surface-variant mb-xs">Transactions</p>
                    <p className="font-body-md text-body-md text-on-surface">2</p>
                  </div>
                </div>
              </div>
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-lg shadow-soft hover:border-primary-container transition-colors group relative cursor-pointer flex flex-col h-full">
                <div className="flex justify-between items-start mb-md">
                  <div className="w-12 h-12 rounded-lg bg-tertiary-container/20 flex items-center justify-center">
                    <span className="material-symbols-outlined text-tertiary">directions_car</span>
                  </div>
                  <button className="text-on-surface-variant hover:text-primary transition-colors p-1 rounded-full hover:bg-surface-container-low opacity-0 group-hover:opacity-100 focus:opacity-100">
                    <span className="material-symbols-outlined text-[20px]">edit</span>
                  </button>
                </div>
                <h3 className="font-headline-md text-headline-md text-on-surface mb-xs">Transportation</h3>
                <div className="mb-auto">
                  <span className="inline-block bg-tertiary-container text-on-tertiary-container font-label-sm text-label-sm px-2 py-1 rounded-full">Variable</span>
                </div>
                <div className="mt-xl border-t border-outline-variant pt-md flex justify-between items-end">
                  <div>
                    <p className="font-label-sm text-label-sm text-on-surface-variant mb-xs">Total Spent (This Month)</p>
                    <p className="font-headline-md text-headline-md text-on-surface font-bold">$320.50</p>
                  </div>
                  <div className="text-right">
                    <p className="font-label-sm text-label-sm text-on-surface-variant mb-xs">Transactions</p>
                    <p className="font-body-md text-body-md text-on-surface">8</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default CategoriesPage
