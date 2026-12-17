"use client";

import { useEffect, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";

const subscribeAuth = (callback) => {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
};

const getTokenSnapshot = () => Boolean(localStorage.getItem("token"));
const getTokenServerSnapshot = () => false;

const ProtectedRoute = ({ children }) => {
  const router = useRouter();
  const isAuthorized = useSyncExternalStore(
    subscribeAuth,
    getTokenSnapshot,
    getTokenServerSnapshot
  );

  useEffect(() => {
    if (!isAuthorized) {
      router.replace("/admin/login");
    }
  }, [isAuthorized, router]);

  if (!isAuthorized) {
    return null;
  }

  return children;
};

export default ProtectedRoute;
