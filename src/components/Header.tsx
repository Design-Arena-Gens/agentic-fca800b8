import Link from 'next/link';

const Header = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold text-gray-800">
            <Link href="/">Shear Elegance</Link>
          </div>
          <nav className="hidden md:flex space-x-6">
            <Link href="/" className="text-gray-600 hover:text-gray-800">Home</Link>
            <Link href="/services" className="text-gray-600 hover:text-gray-800">Services</Link>
            <Link href="/stylists" className="text-gray-600 hover:text-gray-800">Stylists</Link>
            <Link href="/gallery" className="text-gray-600 hover:text-gray-800">Gallery</Link>
            <Link href="/contact" className="text-gray-600 hover:text-gray-800">Contact</Link>
          </nav>
          <div className="md:hidden">
            <button className="text-gray-600 hover:text-gray-800 focus:outline-none">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
