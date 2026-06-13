function Header() {
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="bg-white shadow-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-4 py-3">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          
          <div className="text-center sm:text-left">
            <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-green-700">
              Mini Fintech
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Track your income & expenses easily
            </p>
          </div>

          <div className="text-center sm:text-right">
            <p className="text-xs text-slate-500">Today</p>
            <p className="text-xs sm:text-sm font-medium text-slate-600">
              {today}
            </p>
          </div>

        </div>
      </div>
    </header>
  );
}

export default Header;