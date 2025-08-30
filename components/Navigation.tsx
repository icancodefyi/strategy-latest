import Link from 'next/link';

export default function Navigation() {
  return (
    <nav className="bg-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link href="/" className="text-2xl font-bold text-blue-600">
            StrategyIAS
          </Link>
          <div className="flex space-x-6">
            <Link
              href="/"
              className="text-gray-700 hover:text-blue-600 transition-colors duration-200"
            >
              Home
            </Link>
            <Link
              href="/all-toppers"
              className="text-gray-700 hover:text-blue-600 transition-colors duration-200"
            >
              All Toppers
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
