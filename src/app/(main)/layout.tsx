// import Navbar from "@/components/layout/Navbar";
// import Footer from "@/components/layout/Footer";

// export default function MainLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <>
//       <Navbar darkMode />
//       <div className="flex-1">{children}</div>
//       <Footer />
//     </>
//   );
// }

export default function CancellationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
