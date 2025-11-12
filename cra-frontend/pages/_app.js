import React from "react";
import Head from "next/head";


// --- (1. Import Global CSS ที่จำเป็น) ---
// (เราจะย้าย CSS imports มาไว้ที่นี่ที่เดียว)
import "perfect-scrollbar/css/perfect-scrollbar.css";
// (CSS หลักของ Template)
import "../assets/css/nextjs-material-dashboard.css?v=1.1.0"; 
import "../pages/styles/global-override.css"; 

// --- (2. Import Layouts ของเรา) ---
import Admin from "../layouts/Admin.js";
import Auth from "../layouts/Auth.js";

// นี่คือ _app.js ที่ถูกต้อง
function MyApp({ Component, pageProps }) {

  // --- (3. [สำคัญ!] โค้ดสำหรับแก้ปัญหา Material-UI) ---
  // (ส่วนนี้คือส่วนที่ "ขาด" ไป)
  React.useEffect(() => {
    // ลบ CSS ที่ Server สร้างทิ้งไป
    const jssStyles = document.querySelector("#jss-server-side");
    if (jssStyles) {
      jssStyles.parentElement.removeChild(jssStyles);
    }
  }, []); // <--- สั่งให้ทำงานแค่ครั้งเดียวตอนโหลดหน้า

  // --- (4. Logic สลับ Layout ของเรา) ---
  const Layout = Component.layout || Admin;

  return (
    <React.Fragment>
      <Head>
        <title>Hotel CRA System</title>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, shrink-to-fit=no"
        />
      </Head>

      <Layout>
        <Component {...pageProps} />
      </Layout>

    </React.Fragment>
  );
}

export default MyApp;
