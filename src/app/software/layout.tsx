import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function SoftwareLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar darkMode />
      {children}
      <Footer />
    </>
  );
}
