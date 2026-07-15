"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { CloudinaryUpload } from "@/components/CloudinaryUpload";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface BannerImage {
  id: string;
  image: string;
  device: string;
}

export default function HeroBannerManager() {
  const [images, setImages] = useState<BannerImage[]>([]);
  const [loading, setLoading] = useState(false);
  const [device, setDevice] = useState("");

  const handleChange = (value: string) => {
    setDevice(value);
  };

  // Fetch images
  const fetchImages = async () => {
    const res = await fetch("/api/admin/banner");
    const data = await res.json();
    setImages(data);
  };

  useEffect(() => {
    fetchImages();
  }, []);

  // Handle upload success from CloudinaryUpload component
  const handleUploadSuccess = async (url: string) => {
    setLoading(true);

    await fetch("/api/admin/banner", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ image: url, device }),
    });
    setLoading(false);
    fetchImages();
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/admin/banner/${id}`, {
      method: "DELETE",
    });
    fetchImages();
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">Hero Banner Manager</h2>

      {/* Upload Component */}
      <div className="flex gap-2 items-center mb-2">
        <Select value={device} onValueChange={handleChange}>
          <SelectTrigger className="w-full max-w-48">
            <SelectValue placeholder="Select a device" />
          </SelectTrigger>

          <SelectContent>
            <SelectGroup>
              <SelectLabel>Devices</SelectLabel>

              <SelectItem value="desktop">Desktop</SelectItem>
              <SelectItem value="mobile">Mobile</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div className="mb-6">
        {device && (
          <CloudinaryUpload
            onUploadSuccess={handleUploadSuccess}
            folder={`hero-banner/${device}`}
            loading={loading}
          />
        )}
      </div>

      {/* Image Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {images.map((img) => (
          <div key={img.id} className="relative group">
            <Image
              src={img.image}
              alt="banner"
              width={400}
              height={200}
              className="rounded-lg object-cover w-full h-37.5"
            />
            <div className="absolute capitalize bottom-0 left-0 right-0  text-white p-2">
              {img.device}
            </div>

            <button
              onClick={() => handleDelete(img.id)}
              className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 text-sm rounded opacity-0 group-hover:opacity-100"
            >
              Delete{" "}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
