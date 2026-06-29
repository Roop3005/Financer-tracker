import { Link } from 'react-router-dom'

const LandingPage = () => {
  return (
    <div className="min-h-screen">
      <nav className="fixed top-0 w-full bg-surface/90 backdrop-blur-lg border-b border-outline-variant z-50">
        <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop h-20 flex items-center justify-between">
          <div className="flex items-center gap-md">
            <span className="material-symbols-outlined text-primary-container text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>account_balance_wallet</span>
            <span className="font-headline-md text-headline-md font-semibold text-primary">ExpensePro</span>
          </div>
          <div className="hidden md:flex items-center gap-2xl">
            <a className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors" href="#features">Features</a>
            <a className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors" href="#pricing">Pricing</a>
            <Link className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors" to="/auth">Log In</Link>
            <Link className="bg-primary-container text-on-primary font-body-md text-body-md px-6 py-3 rounded-lg hover:bg-surface-tint transition-colors shadow-md" to="/auth">Start for Free</Link>
          </div>
          <button className="md:hidden text-on-surface">
            <span className="material-symbols-outlined text-3xl">menu</span>
          </button>
        </div>
      </nav>
      <main className="pt-32">
        <section className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop pt-16 pb-24 flex flex-col items-center text-center">
          <h1 className="font-display-lg text-display-lg text-on-surface max-w-4xl mb-6">Master your money with precision</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mb-10 leading-relaxed">Gain complete control over your finances with intelligent tracking, automated categorization, and professional-grade analytics.</p>
          <div className="flex flex-col sm:flex-row gap-6 mb-12">
            <Link className="bg-primary-container text-on-primary font-body-md text-body-md px-10 py-5 rounded-xl hover:bg-surface-tint transition-colors flex items-center justify-center gap-3 shadow-md" to="/auth">
              Start for Free
              <span className="material-symbols-outlined text-2xl">arrow_forward</span>
            </Link>
            <a className="border-2 border-outline text-on-surface font-body-md text-body-md px-10 py-5 rounded-xl hover:bg-surface-container-low transition-colors flex items-center justify-center" href="#demo">
              View Demo
            </a>
          </div>
          <div className="w-full max-w-5xl rounded-xl border border-outline-variant bg-surface-container-lowest shadow-soft overflow-hidden relative">
            <div className="h-12 bg-surface-container-low border-b border-outline-variant flex items-center px-lg gap-md">
              <div className="w-4 h-4 rounded-full bg-error-container"></div>
              <div className="w-4 h-4 rounded-full bg-secondary-container"></div>
              <div className="w-4 h-4 rounded-full bg-primary-container"></div>
            </div>
            <div className="relative w-full aspect-[16/9] bg-surface">
              <img className="w-full h-full object-cover" alt="Dashboard preview" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB45J40vsTS-NShjJ_dvoYcA4cCfwGLhVAAW7huTyKL-enqlROt6sG9Lx5QqwjiaY5rUym6jZ6TXKzU65XOxF5uNFm7oGUs0A727XHGuOSaWW58hANJAoam4L4lc_rLI06mTjTqX3N8MBAkPzTKIGtXkXtkxNfo96rw-nPIPpz2MfmrqOU-kcZWyxknjak-Cm95kFM0hApPeJjdqbw7qYD0L5E0VQ56VMKY9-fw4lfF1vixsgKzK7UHu7eD6io5oceiBGClsPXrRr4" />
            </div>
          </div>
        </section>
        <section className="bg-surface-container-low py-24" id="features">
          <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop">
            <div className="text-center mb-16">
              <h2 className="font-headline-lg text-headline-lg md:text-display-lg text-on-surface mb-md">Engineered for Efficiency</h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant">Everything you need to streamline your financial operations.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2xl">
              <div className="bg-surface-container-lowest p-8 rounded-xl border border-outline-variant shadow-soft hover:border-primary-container transition-colors group">
                <div className="w-16 h-16 rounded-lg bg-surface-container flex items-center justify-center mb-6 group-hover:bg-primary-container transition-colors">
                  <span className="material-symbols-outlined text-primary group-hover:text-on-primary transition-colors text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>sync</span>
                </div>
                <h3 className="font-headline-md text-headline-md text-on-surface mb-3">Automatic Tracking</h3>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">Connect your accounts securely and watch as transactions sync in real-time, eliminating manual entry.</p>
              </div>
              <div className="bg-surface-container-lowest p-8 rounded-xl border border-outline-variant shadow-soft hover:border-primary-container transition-colors group">
                <div className="w-16 h-16 rounded-lg bg-surface-container flex items-center justify-center mb-6 group-hover:bg-primary-container transition-colors">
                  <span className="material-symbols-outlined text-primary group-hover:text-on-primary transition-colors text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>category</span>
                </div>
                <h3 className="font-headline-md text-headline-md text-on-surface mb-3">Smart Categories</h3>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">Our intelligent engine automatically categorizes your spending with high accuracy, saving you hours of reconciliation.</p>
              </div>
              <div className="bg-surface-container-lowest p-8 rounded-xl border border-outline-variant shadow-soft hover:border-primary-container transition-colors group">
                <div className="w-16 h-16 rounded-lg bg-surface-container flex items-center justify-center mb-6 group-hover:bg-primary-container transition-colors">
                  <span className="material-symbols-outlined text-primary group-hover:text-on-primary transition-colors text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>insights</span>
                </div>
                <h3 className="font-headline-md text-headline-md text-on-surface mb-3">Advanced Analytics</h3>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">Uncover spending patterns with beautiful, interactive charts and customizable reports designed for clarity.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="py-24 max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop" id="pricing">
          <div className="text-center mb-16">
            <h2 className="font-headline-lg text-headline-lg md:text-display-lg text-on-surface mb-md">Simple, Transparent Pricing</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-xl">Start for free, upgrade when you need more power.</p>
            <div className="inline-flex bg-surface-container-low p-sm rounded-lg border border-outline-variant items-center">
              <button className="px-lg py-md rounded bg-surface-container-lowest shadow-sm font-label-md text-label-md text-on-surface">Monthly</button>
              <button className="px-lg py-md rounded font-label-md text-label-md text-on-surface-variant hover:text-on-surface transition-colors">Yearly <span className="text-primary-container ml-md">-20%</span></button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2xl max-w-5xl mx-auto">
            <div className="bg-surface-container-lowest p-10 rounded-xl border border-outline-variant shadow-soft flex flex-col">
              <h3 className="font-headline-md text-headline-md text-on-surface mb-2">Basic</h3>
              <div className="mb-6">
                <span className="font-display-lg text-display-lg text-on-surface">$0</span>
                <span className="font-body-md text-body-md text-on-surface-variant">/mo</span>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant mb-8 flex-grow leading-relaxed">Perfect for individuals starting to track their finances.</p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-4 font-body-md text-body-md text-on-surface">
                  <span className="material-symbols-outlined text-primary-container text-2xl">check_circle</span>
                  Up to 2 account connections
                </li>
                <li className="flex items-center gap-4 font-body-md text-body-md text-on-surface">
                  <span className="material-symbols-outlined text-primary-container text-2xl">check_circle</span>
                  Basic categorization
                </li>
                <li className="flex items-center gap-4 font-body-md text-body-md text-on-surface">
                  <span className="material-symbols-outlined text-primary-container text-2xl">check_circle</span>
                  Standard reports
                </li>
              </ul>
              <Link to="/auth" className="w-full border border-outline text-on-surface font-label-md text-label-md px-6 py-4 rounded-lg hover:bg-surface-container-low transition-colors text-center">Get Started</Link>
            </div>
            <div className="bg-surface-container-lowest p-10 rounded-xl border-2 border-primary-container shadow-soft relative flex flex-col">
              <div className="absolute -top-4 right-8 bg-primary-container text-on-primary font-label-sm text-label-sm px-4 py-2 rounded-full">Most Popular</div>
              <h3 className="font-headline-md text-headline-md text-on-surface mb-2">Pro</h3>
              <div className="mb-6">
                <span className="font-display-lg text-display-lg text-on-surface">$10</span>
                <span className="font-body-md text-body-md text-on-surface-variant">/mo</span>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant mb-8 flex-grow leading-relaxed">For power users who need granular control and deep insights.</p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-4 font-body-md text-body-md text-on-surface">
                  <span className="material-symbols-outlined text-primary-container text-2xl">check_circle</span>
                  Unlimited account connections
                </li>
                <li className="flex items-center gap-4 font-body-md text-body-md text-on-surface">
                  <span className="material-symbols-outlined text-primary-container text-2xl">check_circle</span>
                  Custom categorization rules
                </li>
                <li className="flex items-center gap-4 font-body-md text-body-md text-on-surface">
                  <span className="material-symbols-outlined text-primary-container text-2xl">check_circle</span>
                  Advanced analytics & exports
                </li>
                <li className="flex items-center gap-4 font-body-md text-body-md text-on-surface">
                  <span className="material-symbols-outlined text-primary-container text-2xl">check_circle</span>
                  Priority support
                </li>
              </ul>
              <Link to="/auth" className="w-full bg-primary-container text-on-primary font-label-md text-label-md px-6 py-4 rounded-lg hover:bg-surface-tint transition-colors text-center">Start Free Trial</Link>
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-surface border-t border-outline-variant py-10 mt-24">
        <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop flex flex-col items-center gap-6">
          <div className="flex items-center gap-md">
            <span className="material-symbols-outlined text-primary-container text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>account_balance_wallet</span>
            <span className="font-headline-md text-headline-md font-semibold text-primary">ExpensePro</span>
          </div>
          <div className="text-center font-body-md text-body-md text-on-surface-variant">
            © 2026 ExpensePro. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
