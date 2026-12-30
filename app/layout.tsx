import "@fontsource-variable/manrope";
import "./globals.css";
import Navbar from "./components/Navbar";
export const metadata = {
  title: "CourseBoard · Topshiriqlar",
  description: "Darslar va topshiriqlar",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz">
      <body>
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
