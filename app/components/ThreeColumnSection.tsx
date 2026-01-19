export function ThreeColumnSection() {
  const columns = [
    {
      title: 'Partner with us',
      description: 'Join our network of sustainable businesses and make a lasting impact on the environment while growing your brand.',
      bgColor: 'bg-[#1a4d2e]', // dark green
      textColor: 'text-white'
    },
    {
      title: 'Get creative',
      description: 'Unleash your creativity and share your mending expertise with a community that values craftsmanship and sustainability.',
      bgColor: 'bg-white',
      textColor: 'text-gray-900'
    },
    {
      title: 'Mending made easy',
      description: 'Access expert repair services at your fingertips. Simple, convenient, and environmentally conscious solutions for everyone.',
      bgColor: 'bg-[#006700]', // deep red
      textColor: 'text-white'
    }
  ];

  return (
    <section className="grid grid-cols-1 md:grid-cols-3">
      {columns.map((column, index) => (
        <div 
          key={index} 
          className={`${column.bgColor} ${column.textColor} px-12 py-20 flex flex-col justify-between min-h-[400px]`}
        >
          <div>
            <h2 className="text-3xl mb-6 font-light tracking-wide">
              {column.title}
            </h2>
            <p className="mb-8 leading-relaxed opacity-90 font-light">
              {column.description}
            </p>
          </div>
          <button 
            className={`${
              column.bgColor === 'bg-white' 
                ? 'border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white' 
                : 'border-2 border-white hover:bg-white hover:text-gray-900'
            } px-8 py-3 transition-colors self-start font-light tracking-wide`}
          >
            Learn more
          </button>
        </div>
      ))}
    </section>
  );
}