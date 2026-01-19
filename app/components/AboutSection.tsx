import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

export function AboutSection() {
  const stats = [
    { value: '10K+', label: 'Happy Customers' },
    { value: '500+', label: 'Expert Menders' },
    { value: '95%', label: 'Satisfaction Rate' },
    { value: '50K+', label: 'Items Repaired' }
  ];

  return (
    <section className="bg-gray-100 py-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="order-2 md:order-1">
            <ImageWithFallback
              src="https://emojis.wiki/thumbs/emojis/dodo.webp"
              alt="About us"
              className="w-full h-[500px] object-cover"
            />
          </div>

          {/* Content */}
          <div className="order-1 md:order-2">
            <h2 className="text-4xl mb-6 font-light tracking-wide text-gray-900">
              About us
            </h2>
            <p className="text-lg mb-8 text-gray-700 leading-relaxed font-light">
              We're on a mission to revolutionize the way people think about repair and sustainability. 
              By connecting skilled craftspeople with those who value quality and longevity, we're building 
              a community that celebrates mending over disposal.
            </p>
            <p className="text-lg mb-12 text-gray-700 leading-relaxed font-light">
              Our platform brings together businesses, creators, and consumers in a seamless ecosystem 
              that makes sustainable choices the easy choice.
            </p>

            {/* Statistics */}
            <div className="grid grid-cols-2 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center md:text-left">
                  <div className="text-4xl mb-2 text-[#1a4d2e] font-light">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600 tracking-wide uppercase">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}