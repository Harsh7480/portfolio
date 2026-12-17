"use client";

import { useRouter } from "next/navigation";

const Navbar = () => {
  const router = useRouter();

  const logout = () => {
    localStorage.removeItem("token");
    router.push("/admin/login");
  };

  return (
    <header className="h-16 bg-white shadow flex items-center justify-end px-6">
      <button
        onClick={logout}
        className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
      >
        Logout
      </button>
    </header>
  );
};

export default Navbar;
