import { useEffect } from "react";
import { useRouter } from "next/router";

// Higher-Order Component สำหรับตรวจสอบ Authentication
export default function withAuth(Component) {
  return function AuthenticatedComponent(props) {
    const router = useRouter();

    useEffect(() => {
      // ตรวจสอบว่ามี session หรือไม่
      const isAuthenticated = localStorage.getItem("isAuthenticated");
      
      if (!isAuthenticated) {
        // ถ้าไม่มี session ให้ redirect ไปหน้า login
        router.push("/login");
      }
    }, [router]);

    // ถ้ามี session แล้วให้แสดง Component ปกติ
    return <Component {...props} />;
  };
}

// ฟังก์ชันสำหรับ Logout
export function logout() {
  localStorage.removeItem("isAuthenticated");
  localStorage.removeItem("userEmail");
  localStorage.removeItem("userName");
  window.location.href = "/login";
}

// ฟังก์ชันสำหรับดึงข้อมูล User
export function getCurrentUser() {
  return {
    email: localStorage.getItem("userEmail"),
    name: localStorage.getItem("userName"),
    isAuthenticated: localStorage.getItem("isAuthenticated") === "true",
  };
}

