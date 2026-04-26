import { Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-[#f7f8fc]">
      {/* Navbar */}
      <nav className="bg-[#142749] text-white px-6 py-4 shadow-md flex justify-between items-center">
        <h1 className="text-xl font-bold tracking-wide">Memo App 🚀</h1>

        <p className="text-sm opacity-80">Your ideas, organized</p>
      </nav>

      {/* Page Content */}
      <main className="p-6 max-w-6xl mx-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;