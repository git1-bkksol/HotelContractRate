// layouts/Auth.js
import React from "react";

// นี่คือ "Layout เปล่า" (React Fragment)
// มันมีหน้าที่แค่ "ส่งผ่าน" children (หน้า Login) ออกไปเลย
// โดย "ไม่สร้าง" <div> ครอบมัน
export default function Auth({ children }) {
  return <>{children}</>;
}