const Topbar = () => {
  return (
    <header className="flex justify-between items-center w-full px-lg h-16 bg-surface border-b border-outline-variant sticky top-0 z-40 max-w-[1440px] mx-auto">
      <div className="md:hidden">
        <h1 className="font-headline-md text-headline-md font-semibold text-primary">ExpensePro</h1>
      </div>
      <div className="flex items-center gap-sm bg-surface-container-lowest border border-outline-variant rounded-lg px-md py-xs ml-auto w-64 focus-within:border-primary-container focus-within:ring-2 focus-within:ring-primary-container/20 transition-all">
        <span className="material-symbols-outlined text-secondary text-[20px]">search</span>
        <input className="bg-transparent border-none focus:ring-0 w-full font-body-sm text-body-sm text-on-surface p-0 ml-sm placeholder-secondary" placeholder="Search..." type="text" />
      </div>
      <div className="flex items-center gap-md ml-lg">
        <button className="text-on-surface-variant hover:bg-surface-container rounded-full p-2 transition-colors">
          <span className="material-symbols-outlined">notifications</span>
        </button>
        <button className="text-on-surface-variant hover:bg-surface-container rounded-full p-2 transition-colors">
          <span className="material-symbols-outlined">contrast</span>
        </button>
        <div className="w-8 h-8 rounded-full bg-surface-container-high overflow-hidden border border-outline-variant cursor-pointer ml-sm">
          <img alt="User Profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAjhNgYVyN_qwuPhcI55cGaecRUDHrwLdgoUZgxyb15dr0CjUCorwqW2OvlXd0f6t1sbhlE7XuCFY2Nx_xwsu1g17f0hptPnn3JrGAoinAgdOgsTIoReM3UjBnMQGGsqSEpm16wPUgxGfgtA3fkSVJpvQ8NIZF5Fsy34d0RQouwUqgp0wjfFXl4orzpo-cCQfpj4TUfxusmhesVmpvukSrD4duwGS1HZRcQ6MJ_xGn0w4zayp5ya8vSLPq0KyuyaOOHLV86Vr7pTYc" />
        </div>
      </div>
    </header>
  )
}

export default Topbar
