import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Layout() {
  return (
    <div className="min-h-screen bg-[#dbe6db] text-gray-800">
      <Navbar />
      <main className="pt-20">
        <Outlet />
      </main>
    </div>
  );
}
