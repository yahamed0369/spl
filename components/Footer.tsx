"use client";
import Link from "next/link";
import Image from "next/image";
import {
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              {/* Replace with Image if needed */}
              <div className="bg-gray-200 rounded-lg p-4">
                <Image
                  src="/images/logo.png"
                  alt="Fish Me Aqua Logo"
                  width={40}
                  height={40}
                  className="w-8 h-8"
                />
              </div>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              We create premium signage that captures attention and strengthens
              your brand. From illuminated signs and channel letters to custom
              banners and corporate branding, Sign Pro Ltd. provides complete
              signage solutions tailored to your business.
            </p>
          </div>

          {/* Helpful Links */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4">
              HELPFUL LINKS
            </h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <Link href="/" className="hover:text-blue-600">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-blue-600">
                  Product
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-blue-600">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-blue-600">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-blue-600">
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-and-conditions"
                  className="hover:text-blue-600"
                >
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-blue-600">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Shop Address */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4">
              SHOP ADDRESS
            </h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-blue-600" />
                <span>
                  SR Plaza, B-4 , 2nd Floor, Mazar road, Mirpur 1, Dhaka 1216
                </span>
              </li>
              <li className="flex gap-2">
                <Phone className="w-4 h-4 text-blue-600" />
                <span>+880 1347-145774</span>
              </li>
              <li className="flex gap-2">
                <Mail className="w-4 h-4 text-blue-600" />
                <span>signproltd.web@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4">
              GET IN TOUCH
            </h3>
            {/* // add social media icons here if needed */}
            <div className="flex gap-4">
              <Link
                href="https://www.facebook.com/signproltd"
                target="_blank"
                className="text-gray-600 hover:text-blue-600"
              >
                <Facebook className="w-6 h-6" />
              </Link>
              <Link
                href="https://www.instagram.com/sign_pro_ltd"
                target="_blank"
                className="text-gray-600 hover:text-blue-600"
              >
                <Instagram className="w-6 h-6" />
              </Link>
              {/* <Link
                href="#"
                target="_blank"
                className="text-gray-600 hover:text-blue-600"
              >
                <Youtube className="w-6 h-6" />
              </Link> */}
              <Link
                href="https://www.linkedin.com/in/sign-pro-ltd-ab7a263b3"
                target="_blank"
                className="text-gray-600 hover:text-blue-600"
              >
                <Linkedin className="w-6 h-6" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t text-center py-4 text-xs text-gray-500">
        © 2026 All right reserved by Sign Pro Ltd.
      </div>
    </footer>
  );
};

export default Footer;
