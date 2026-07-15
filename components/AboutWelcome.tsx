const AboutWelcome = () => {
  const images = [
    {
      src: "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?q=80&w=600",
      alt: "Seahorse",
    },
    {
      src: "https://images.unsplash.com/photo-1524704654690-b56c05c78a00?q=80&w=600",
      alt: "Tropical Fish",
    },
    {
      src: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=600",
      alt: "Sea Turtle",
    },
  ];
  return (
    <section className="bg-white py-16 px-4 md:px-8 lg:px-16 overflow-hidden">
      <div className="max-w-285 mx-auto grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* === Left Side: Custom Shaped Image Gallery === */}
        <div>
          <div className="flex justify-center gap-3 md:gap-5 transform -skew-x-14">
            {images.map((img, index) => (
              <div
                key={index}
                className="relative w-24 h-72 md:w-32 md:h-95 overflow-hidden rounded-lg shadow-2xl transition-transform duration-500 hover:scale-105 translate-y-0"
              >
                {/* 3. The Counter-Skew: We tilt the image back (+18deg) so the fish look normal */}
                <img
                  src={img.src}
                  alt={img.alt}
                  className="absolute inset-0 h-full w-full object-cover transform skew-x-10 scale-[1.5]"
                />
              </div>
            ))}
          </div>
        </div>

        {/* === Right Side: Text Content === */}
        <div className="space-y-6 order-1 md:order-2">
  <h2 className="text-[40px] leading-tight font-extrabold text-[#001737]">
    Welcome To Sign Pro Ltd.
  </h2>

  <h3 className="text-xl font-bold text-[#001737] tracking-tight">
    Premium Signage Solutions That Elevate Your Brand
  </h3>

  <p className="text-[#6C757D] leading-relaxed text-[16px]">
    At Sign Pro Ltd., we specialize in designing, manufacturing, and installing
    high-quality signage solutions for businesses of every size. From
    eye-catching LED lighting signs and illuminated channel letters to custom
    business signs, branding banners, and indoor or outdoor displays, we
    combine creativity, premium materials, and expert craftsmanship to help
    your brand stand out and leave a lasting impression.
  </p>
</div>
      </div>
    </section>
  );
};

export default AboutWelcome;
