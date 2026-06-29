import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'
import { useState } from 'react'

const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState('general')

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col md:ml-[260px] min-h-screen">
        <Topbar />
        <main className="flex-1 p-lg max-w-[1440px] w-full mx-auto">
          <div className="mb-lg">
            <h2 className="font-headline-lg text-headline-lg text-on-surface">Settings & Profile</h2>
            <p className="font-body-md text-body-md text-secondary mt-xs">Manage your account preferences and personal information.</p>
          </div>
          <div className="flex flex-col lg:flex-row gap-lg items-start">
            <aside className="w-full lg:w-64 shrink-0 bg-surface border border-outline-variant rounded-lg p-sm shadow-soft">
              <nav className="flex flex-col gap-xs">
                <button
                  onClick={() => setActiveTab('general')}
                  className={`w-full flex items-center gap-xs px-md py-sm rounded-md font-label-md text-label-md transition-colors text-left border-l-2 ${
                    activeTab === 'general' ? 'bg-surface-container-low text-primary border-primary' : 'text-secondary hover:bg-surface-container-lowest hover:text-on-surface border-transparent'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">manage_accounts</span> General
                </button>
                <button
                  onClick={() => setActiveTab('security')}
                  className={`w-full flex items-center gap-xs px-md py-sm rounded-md font-label-md text-label-md transition-colors text-left border-l-2 ${
                    activeTab === 'security' ? 'bg-surface-container-low text-primary border-primary' : 'text-secondary hover:bg-surface-container-lowest hover:text-on-surface border-transparent'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">security</span> Security
                </button>
                <button
                  onClick={() => setActiveTab('notifications')}
                  className={`w-full flex items-center gap-xs px-md py-sm rounded-md font-label-md text-label-md transition-colors text-left border-l-2 ${
                    activeTab === 'notifications' ? 'bg-surface-container-low text-primary border-primary' : 'text-secondary hover:bg-surface-container-lowest hover:text-on-surface border-transparent'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">notifications_active</span> Notifications
                </button>
                <button
                  onClick={() => setActiveTab('billing')}
                  className={`w-full flex items-center gap-xs px-md py-sm rounded-md font-label-md text-label-md transition-colors text-left border-l-2 ${
                    activeTab === 'billing' ? 'bg-surface-container-low text-primary border-primary' : 'text-secondary hover:bg-surface-container-lowest hover:text-on-surface border-transparent'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">credit_card</span> Billing
                </button>
              </nav>
            </aside>
            <div className="flex-1 flex flex-col gap-lg w-full">
              <section className="bg-surface rounded-lg border border-outline-variant shadow-soft p-lg">
                <h3 className="font-headline-md text-headline-md text-on-surface mb-md">Profile Information</h3>
                <div className="flex flex-col sm:flex-row gap-lg items-start sm:items-center mb-lg">
                  <div className="relative">
                    <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-outline-variant bg-surface-container-lowest">
                      <img alt="Profile Picture" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSFQ17nqGVZnvLewOxsVYs7oT3MBgG7spcmNSnPLp63Vq3bbHwbZ_qJTNHqaauOMH91I85_k3mNwJy_HiKu8Ytj5zUiKvWk17R6WjuxhkXSzo2A1OWl6RCZOuKYLfq5baUMbnj6QDhfIDgKD9rnNKaq12i2W9rmFUgM92DB2EcvNdio_kFfqKnqiLanRgyQGnIjNWnZwQWaFTp8UXDbA1i9o4bWrgNGukUkZzcCBfzPianbs-G_oPUT5384tzLiQLNysKzZDcgJ4c" />
                    </div>
                    <button className="absolute bottom-0 right-0 bg-[#10b981] text-white rounded-full p-1.5 shadow-sm hover:bg-[#059669] transition-colors border border-surface">
                      <span className="material-symbols-outlined text-[16px]">edit</span>
                    </button>
                  </div>
                  <div className="flex-1 w-full">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                      <div className="flex flex-col gap-xs">
                        <label className="font-label-md text-label-md text-secondary">Full Name</label>
                        <input className="bg-surface-container-lowest border border-outline-variant rounded-md px-sm py-xs font-body-sm text-body-sm text-on-surface focus:outline-none focus:border-[#10b981] focus:ring-1 focus:ring-[#10b981] transition-shadow w-full" type="text" value="Jane Doe" />
                      </div>
                      <div className="flex flex-col gap-xs">
                        <label className="font-label-md text-label-md text-secondary">Email Address</label>
                        <input className="bg-surface-container-lowest border border-outline-variant rounded-md px-sm py-xs font-body-sm text-body-sm text-on-surface focus:outline-none focus:border-[#10b981] focus:ring-1 focus:ring-[#10b981] transition-shadow w-full" type="email" value="jane.doe@example.com" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex justify-end">
                  <button className="bg-[#10b981] hover:bg-[#059669] text-white font-label-md text-label-md py-xs px-md rounded-md transition-colors shadow-sm">Save Changes</button>
                </div>
              </section>
              <section className="bg-surface rounded-lg border border-outline-variant shadow-soft p-lg">
                <h3 className="font-headline-md text-headline-md text-on-surface mb-md">Application Preferences</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
                  <div className="flex flex-col gap-xs">
                    <label className="font-label-md text-label-md text-secondary">Default Currency</label>
                    <select className="bg-surface-container-lowest border border-outline-variant rounded-md px-sm py-xs font-body-sm text-body-sm text-on-surface focus:outline-none focus:border-[#10b981] focus:ring-1 focus:ring-[#10b981] transition-shadow w-full appearance-none">
                      <option>USD ($)</option>
                      <option>EUR (€)</option>
                      <option>GBP (£)</option>
                      <option>JPY (¥)</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label className="font-label-md text-label-md text-secondary">Language</label>
                    <select className="bg-surface-container-lowest border border-outline-variant rounded-md px-sm py-xs font-body-sm text-body-sm text-on-surface focus:outline-none focus:border-[#10b981] focus:ring-1 focus:ring-[#10b981] transition-shadow w-full appearance-none">
                      <option>English (US)</option>
                      <option>Spanish</option>
                      <option>French</option>
                      <option>German</option>
                    </select>
                  </div>
                  <div className="flex items-center justify-between md:col-span-2 pt-sm border-t border-outline-variant">
                    <div>
                      <p className="font-body-md text-body-md font-medium text-on-surface">Dark Mode</p>
                      <p className="font-body-sm text-body-sm text-secondary">Toggle between light and dark themes.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" />
                      <div className="w-11 h-6 bg-secondary-fixed-dim peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#10b981]"></div>
                    </label>
                  </div>
                </div>
              </section>
              <section className="bg-error-container/20 rounded-lg border border-error/20 shadow-soft p-lg mt-md">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-md">
                  <div>
                    <h3 className="font-headline-md text-headline-md text-error mb-xs">Danger Zone</h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">Permanently delete your account and all associated data. This action cannot be undone.</p>
                  </div>
                  <button className="shrink-0 bg-error hover:bg-[#93000a] text-white font-label-md text-label-md py-sm px-md rounded-md transition-colors shadow-sm flex items-center gap-sm">
                    <span className="material-symbols-outlined text-[18px]">delete_forever</span> Delete Account
                  </button>
                </div>
              </section>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default SettingsPage
