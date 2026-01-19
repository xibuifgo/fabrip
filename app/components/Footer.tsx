export function Footer() {
  return (
    <footer className="bg-black text-white py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-center items-center gap-8">
          <a 
            href="#terms" 
            className="text-gray-400 hover:text-white transition-colors font-light tracking-wide"
          >
            Terms & Conditions
          </a>
          <span className="hidden md:block text-gray-600">|</span>
          <a 
            href="#privacy" 
            className="text-gray-400 hover:text-white transition-colors font-light tracking-wide"
          >
            Privacy Policy
          </a>
          <span className="hidden md:block text-gray-600">|</span>
          <a 
            href="#service-policy" 
            className="text-gray-400 hover:text-white transition-colors font-light tracking-wide"
          >
            Service Policy
          </a>
        </div>
        <div className="text-center mt-8 text-gray-500 text-sm font-light">
          © 2026 All rights reserved
        </div>
      </div>
    </footer>
  );
}