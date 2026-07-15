import Link from "next/link";
import React from "react";
const SectionBanner = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => {
  return (
    <div className="bg-[url(/images/yellow-fish.png)] bg-cover bg-center h-64 flex items-center justify-center">
      <div>
        <div className="text-4xl font-bold mb-2">
          <h1>{title}</h1>
        </div>
        <div className="text-xl  flex gap-1">
          <Link href="/" className="font-bold">
            Home
          </Link>{" "}
          <span className="font-bold">&gt;</span>
          {children}
        </div>
      </div>
    </div>
  );
};

export default SectionBanner;
