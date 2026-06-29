import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

type PaymentMethod = 'card' | 'cash' | 'transfer'

interface ExpenseFormData {
  amount: string
  category: string
  date: string
  paymentMethod: PaymentMethod
  description: string
}

const AddExpensePage = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState<ExpenseFormData>({
    amount: '',
    category: '',
    date: new Date().toISOString().split('T')[0],
    paymentMethod: 'card',
    description: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would typically send the data to your backend
    console.log('Expense data:', formData)
    navigate('/dashboard')
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col md:ml-[260px] min-h-screen">
        <Topbar />
        <main className="flex-1 flex items-center justify-center p-gutter">
          <div className="w-full max-w-md bg-surface-container-lowest rounded-xl shadow-soft border border-outline-variant overflow-hidden">
            <div className="flex justify-between items-center p-lg border-b border-outline-variant bg-surface-container-lowest">
              <h2 className="font-headline-md text-headline-md text-on-surface">Add Expense</h2>
              <button onClick={() => navigate('/dashboard')} className="text-on-surface-variant hover:bg-surface-container hover:text-on-surface p-sm rounded-full transition-colors flex items-center justify-center">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-lg flex flex-col gap-lg bg-surface-container-lowest">
              <div className="flex flex-col gap-sm">
                <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="amount">Amount</label>
                <div className="relative flex items-center focus-ring transition-all rounded-lg bg-surface-container-lowest border border-outline-variant">
                  <span className="absolute left-md font-headline-lg text-headline-lg text-on-surface-variant select-none">$</span>
                  <input
                    type="number"
                    id="amount"
                    name="amount"
                    min="0"
                    step="0.01"
                    value={formData.amount}
                    onChange={handleChange}
                    className="w-full pl-xl pr-md py-md bg-transparent border-none focus:ring-0 font-headline-lg text-headline-lg text-on-surface placeholder:text-outline-variant rounded-lg"
                    placeholder="0.00"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-lg">
                <div className="flex flex-col gap-sm">
                  <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="category">Category</label>
                  <div className="relative focus-ring transition-all rounded-lg bg-surface-container-lowest border border-outline-variant">
                    <span className="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none">category</span>
                    <span className="material-symbols-outlined absolute right-sm top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none">expand_more</span>
                    <select
                      id="category"
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      className="w-full pl-10 pr-xl py-sm bg-transparent border-none focus:ring-0 font-body-sm text-body-sm text-on-surface appearance-none cursor-pointer rounded-lg"
                    >
                      <option disabled value="">Select category</option>
                      <option value="dining">Dining</option>
                      <option value="transport">Transport</option>
                      <option value="software">Software</option>
                      <option value="office">Office Supplies</option>
                    </select>
                  </div>
                </div>
                <div className="flex flex-col gap-sm">
                  <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="date">Date</label>
                  <div className="relative focus-ring transition-all rounded-lg bg-surface-container-lowest border border-outline-variant">
                    <input
                      type="date"
                      id="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full px-md py-sm bg-transparent border-none focus:ring-0 font-body-sm text-body-sm text-on-surface rounded-lg"
                    />
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-sm">
                <label className="font-label-md text-label-md text-on-surface-variant">Payment Method</label>
                <div className="flex gap-md">
                  {(['card', 'cash', 'transfer'] as const).map((method) => (
                    <label key={method} className="flex items-center gap-xs cursor-pointer group">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={method}
                        checked={formData.paymentMethod === method}
                        onChange={handleChange}
                        className="custom-radio w-4 h-4 text-primary-container border-outline-variant focus:ring-primary-container focus:ring-opacity-20 cursor-pointer"
                      />
                      <span className="font-body-sm text-body-sm text-on-surface group-hover:text-primary transition-colors flex items-center gap-xs">
                        <span className="material-symbols-outlined text-[18px]">
                          {method === 'card' ? 'credit_card' : method === 'cash' ? 'payments' : 'account_balance'}
                        </span>
                        {method.charAt(0).toUpperCase() + method.slice(1)}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-sm">
                <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="description">Description</label>
                <div className="focus-ring transition-all rounded-lg bg-surface-container-lowest border border-outline-variant">
                  <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows={3}
                    className="w-full px-md py-sm bg-transparent border-none focus:ring-0 font-body-sm text-body-sm text-on-surface placeholder:text-outline-variant resize-none rounded-lg"
                    placeholder="What was this expense for?"
                  />
                </div>
              </div>
            </form>
            <div className="p-lg bg-surface-container-low border-t border-outline-variant flex justify-end gap-md">
              <button
                type="button"
                onClick={() => navigate('/dashboard')}
                className="px-lg py-sm rounded-lg font-label-md text-label-md border border-outline-variant text-on-surface bg-surface-container-lowest hover:bg-surface-container transition-colors focus:outline-none focus:ring-2 focus:ring-primary-container focus:ring-opacity-20"
              >
                Cancel
              </button>
              <button
                type="submit"
                form="expense-form"
                className="px-lg py-sm rounded-lg font-label-md text-label-md bg-primary-container text-on-primary hover:bg-surface-tint transition-colors focus:outline-none focus:ring-2 focus:ring-primary-container focus:ring-opacity-20 flex items-center gap-sm"
              >
                <span className="material-symbols-outlined text-[18px]">save</span>
                Save Expense
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default AddExpensePage
