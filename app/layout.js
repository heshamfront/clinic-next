import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata = {
  title: "مستشفى الصحة - رعاية صحية متميزة",
  description: "مستشفى الصحة يقدم أفضل الخدمات الطبية والرعاية الصحية بأحدث التقنيات",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <Header />
        <main className="min-h-screen">
          {children}
          {/* console.log({children}); */}
        </main>
        <Footer />
      </body>
    </html>
  );
}
