import Link from "next/link";
export default function NewArrivalSection() {
  return (
    <section className="w-full bg-[#d9d2cc] py-16 px-6 md:px-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between">
        {/* Left Content */}
        <div className="max-w-xl z-10">
          <p className="text-blue-500 text-lg font-medium mb-4">New Arrival</p>

          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6">
            Ready to Deliver
          </h1>

          <p className="text-gray-600 text-lg mb-8 leading-relaxed">
            Transform your business with premium signage solutions. Explore our collection of LED signs, custom business signs, branding banners, and illuminated displays.
          </p>
          <Link href="/products">
            <button className="bg-gray-800 cursor-pointer rounded-full capitalize text-white px-8 py-3 font-semibold hover:bg-gray-700 transition">
              visit shop
            </button>
          </Link>
        </div>

        {/* Right Circle */}
        <div className="absolute right-[-150px] md:right-10 top-1/2 -translate-y-1/2">
          <div className="w-[250px] h-[250px] md:w-[350px] md:h-[350px] bg-[#e6d6c8] rounded-full"></div>
        </div>
      </div>
    </section>
  );
}
