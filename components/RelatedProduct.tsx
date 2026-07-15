import { Heart, Share2, Plus } from "lucide-react";

const RelatedProduct = (props: any) => {
  const { name, price, oldPrice, tag, images } = props;
  return (
    <div className="group cursor-pointer">
      <div className="bg-[#F4F5F7] aspect-square flex items-center justify-center p-8 relative overflow-hidden">
        {tag && (
          <span className="absolute top-4 right-4 bg-teal-400 text-white text-[10px] font-bold px-3 py-3 rounded-full uppercase tracking-tighter">
            {tag}
          </span>
        )}
        <img
          src={
            images && images.length > 0 ? images[0] : "/api/placeholder/400/400"
          }
          alt={name}
          className="group-hover:scale-110 transition duration-500 mix-blend-multiply"
        />

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-4">
          <button className="bg-white text-orange-500 px-8 py-3 font-bold text-sm w-48 cursor-pointer">
            Add to cart
          </button>
        </div>
      </div>
      <div className="p-5 bg-gray-50">
        <h3 className="font-bold text-xl text-gray-800 mb-1">{name}</h3>
        <div className="flex items-center gap-3">
          <span className="font-medium text-gray-800">৳ {price}</span>
        </div>
      </div>
    </div>
  );
};

export default RelatedProduct;
