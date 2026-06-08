import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4 bg-gray-50">
      <div className="text-center">
        <p className="text-8xl font-extrabold text-gray-200 select-none">404</p>
        <h1 className="text-2xl font-bold text-gray-900 mt-4 mb-2">
          Page not found
        </h1>
        <p className="text-gray-500 mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link href="/" className="inline-flex items-center gap-2.5 px-6 py-3 rounded-md font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl" style={{ background: 'linear-gradient(135deg, #FF3B30, #FF6258)', boxShadow: '0 8px 24px rgba(255, 59, 48, 0.3)' }}>
          Go back home
        </Link>
      </div>
    </main>
  );
}
