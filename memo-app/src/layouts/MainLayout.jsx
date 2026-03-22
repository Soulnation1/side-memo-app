import { Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <div>
      <nav className="bg-[#142749] text-white p-4">
        <h1 className="text-lg font-bold">Memo App 🚀</h1>
      </nav>

      <main className="p-4">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;