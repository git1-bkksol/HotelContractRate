import React from "react";
import Document, { Html, Head, Main, NextScript } from "next/document";
import { ServerStyleSheets } from "@material-ui/core/styles";

export default class MyDocument extends Document {
  render() {
    return (
      // 1. เพิ่ม <Html> ที่มันฟ้องว่าขาด
      <Html lang="en">
        {/* 2. เพิ่ม <Head /> */}
        <Head>
          {/* (ใส่ <meta> หรือ <link> อื่นๆ ตรงนี้ ถ้า Template มันเคยมี) */}
        </Head>
        <body>
          {/* 3. เพิ่ม <Main /> (หน้าเว็บจะถูก Render ตรงนี้) */}
          <Main />
          {/* 4. เพิ่ม <NextScript /> (ไฟล์ JS จะถูกโหลดตรงนี้) */}
          <NextScript />
        </body>
      </Html>
    );
  }
}

// --- ส่วนนี้สำคัญมากสำหรับ Material-UI (ห้ามลบ!) ---
// (มันคือโค้ดที่ทำให้ CSS ทำงานถูกต้องตอนโหลดหน้าเว็บ)
MyDocument.getInitialProps = async (ctx) => {
  const sheets = new ServerStyleSheets();
  const originalRenderPage = ctx.renderPage;

  ctx.renderPage = () =>
    originalRenderPage({
      enhanceApp: (App) => (props) => sheets.collect(<App {...props} />),
    });

  const initialProps = await Document.getInitialProps(ctx);

  return {
    ...initialProps,
    styles: [
      ...React.Children.toArray(initialProps.styles),
      sheets.getStyleElement(),
    ],
  };
};