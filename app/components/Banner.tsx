export function Banner() {
  return (
    <section className="relative bg-gradient-to-br from-green-300 to-green-900 text-white min-h-[600px] flex items-center">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl">
          <h1 className="text-6xl mb-6 font-light tracking-tight">
            Welcome to the Future of Mending
          </h1>
          <p className="text-xl mb-8 text-gray-300 font-light leading-relaxed">
            Connecting creators, businesses, and communities through sustainable repair solutions
          </p>
          <a href="/get-mending" className="bg-white text-black px-8 py-4 hover:bg-gray-200 transition-colors font-light tracking-wide">
            Get Mending
          </a>
        </div>
      </div>
    </section>
  );
}