import React, { useState } from "react";
import { Star, ArrowRight } from "lucide-react";

interface Review {
  id: string;
  name: string;
  message: string;
  rating: number;
  date: string;
}

const ProductTabs = ({ description }: { description: string }) => {
  const [activeTab, setActiveTab] = useState("description"); // Default to reviews for this demo
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [reviews, setReviews] = useState<Review[]>([]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim() || rating === 0) {
      alert("Please provide a name, message, and a star rating.");
      return;
    }
    const res = await fetch("/api/review", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, message, rating }),
    });

    if (!res.ok) {
      alert("Failed to submit review.");
      return;
    }

    const newReview: Review = {
      id: Date.now().toString(),
      name,
      message,
      rating,
      date: new Date().toLocaleDateString(),
    };

    // Add the new review to the top of the list
    setReviews([newReview, ...reviews]);
    setName("");
    setMessage("");
    setRating(0);
    setHoverRating(0);
  };

  return (
    <section className="mt-24 border-t border-gray-100 pt-12">
      {/* Tab Headers */}
      <div className="flex justify-center gap-12 text-2xl mb-12">
        <button
          onClick={() => setActiveTab("description")}
          className={`transition-colors ${activeTab === "description" ? "text-black font-semibold" : "text-gray-300"}`}
        >
          Description
        </button>
        <button
          onClick={() => setActiveTab("reviews")}
          className={`transition-colors ${activeTab === "reviews" ? "text-black font-semibold" : "text-gray-300"}`}
        >
          Reviews
        </button>
      </div>

      <div className="max-w-3xl mx-auto px-4">
        {activeTab === "description" ? (
          /* Description Content */
          <div className="text-center text-gray-400 leading-8 text-[15px] space-y-6">
            <p>{description}</p>
          </div>
        ) : (
          /* Reviews Content / Form */
          <div className="space-y-12">
            {/* Display Reviews */}
            {reviews.length > 0 && (
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-gray-800">
                  {reviews.length} {reviews.length === 1 ? "Review" : "Reviews"}
                </h3>
                <div className="space-y-6">
                  {reviews.map((review) => (
                    <div
                      key={review.id}
                      className="border-b border-gray-100 pb-6"
                    >
                      <div className="flex items-center gap-4 mb-2">
                        <span className="font-semibold text-gray-800">
                          {review.name}
                        </span>
                        <span className="text-sm text-gray-400">
                          {review.date}
                        </span>
                      </div>
                      <div className="flex gap-1 mb-3">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            size={14}
                            fill={review.rating >= star ? "black" : "none"}
                            color="black"
                          />
                        ))}
                      </div>
                      <p className="text-gray-600 leading-relaxed">
                        {review.message}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Review Form */}
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <label className="block font-semibold text-gray-800">
                  Your name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-1 focus:ring-cyan-500 transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="block font-semibold text-gray-800">
                  Message
                </label>
                <textarea
                  placeholder="Write here"
                  rows={6}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-1 focus:ring-cyan-500 transition-all resize-none placeholder:text-gray-300"
                />
              </div>

              <div className="flex items-center gap-3">
                <span className="font-semibold text-gray-800">Ratting:</span>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={20}
                      className="cursor-pointer transition-colors"
                      fill={(hoverRating || rating) >= star ? "black" : "none"}
                      color="black"
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => setRating(star)}
                    />
                  ))}
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <button
                  className="bg-[#46B3E2] text-white px-8 py-3 rounded-lg flex items-center gap-2 font-medium hover:bg-[#3ba1cd] transition-colors shadow-sm"
                  type="submit"
                >
                  Submit <ArrowRight size={18} />
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductTabs;
