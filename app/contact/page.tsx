"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { MapPin, Phone, Mail } from "lucide-react";

// Shadcn UI Components
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import SectionBanner from "@/components/SectionBanner";
import { toast } from "sonner";

// Validation Schema
const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  subject: z
    .string()
    .min(10, "Subject must be at least 10 characters")
    .optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    try {
      const response = await fetch("/api/contact-us", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        reset();
        toast.success("Message sent successfully!");
      } else {
        toast.error("Failed to send message. Please try again.");
      }
    } catch (error) {
      console.error("Error sending message:", error);
      toast.error("An error occurred. Please try again.");
    }
  };

  return (
    <>
      <SectionBanner title="Contact Us">
        <h1>Contact</h1>
      </SectionBanner>
      <div className="max-w-6xl mx-auto px-4 py-16 text-[#242424]">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Get In Touch With Us</h2>
          <p className="text-gray-400 max-w-xl mx-auto text-sm">
            For More Information About Our Product & Services. Please Feel Free
            To Drop Us An Email. Our Staff Always Be There To Help You Out. Do
            Not Hesitate!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20">
          {/* Left Info Section */}
          <div className="space-y-10">
            <ContactDetail
              icon={<MapPin className="w-6 h-6" />}
              title="Address"
              desc="SR Plaza, B-4 , 2nd Floor, Mazar road, Mirpur 1, Dhaka 1216"
            />
            <ContactDetail
              icon={<Phone className="w-6 h-6" />}
              title="Phone"
              desc="Mobile: +8801347-145774"
            />
            <ContactDetail
              icon={<Mail className="w-6 h-6" />}
              title="Email"
              desc="signproltd.web@gmail.com"
            />
          </div>

          {/* Right Form Section */}
          <div className="md:col-span-2">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="font-bold">
                  Your name
                </Label>
                <Input
                  id="name"
                  placeholder="Your name"
                  {...register("name")}
                  className={`h-10 rounded-xl border-gray-300 ${errors.name ? "border-red-500" : ""}`}
                />
                {errors.name && (
                  <p className="text-red-500 text-xs">{errors.name.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="font-bold">
                  Email address
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Abc@def.com"
                  {...register("email")}
                  className={`h-10 rounded-xl border-gray-300 ${errors.email ? "border-red-500" : ""}`}
                />
                {errors.email && (
                  <p className="text-red-500 text-xs">{errors.email.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject" className="font-bold">
                  Subject
                </Label>
                <Input
                  id="subject"
                  placeholder="Subject"
                  {...register("subject")}
                  className="h-10 rounded-xl border-gray-300"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="font-bold">
                  Message
                </Label>
                <Textarea
                  id="message"
                  placeholder="Hi! I'd like to ask about"
                  {...register("message")}
                  className={`min-h-30 rounded-xl border-gray-300 resize-none ${errors.message ? "border-red-500" : ""}`}
                />
                {errors.message && (
                  <p className="text-red-500 text-xs">
                    {errors.message.message}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="bg-[#299ed3] hover:bg-[#2389b8] text-white px-16 h-10 cursor-pointer rounded-md font-medium"
              >
                {isSubmitting ? "Sending..." : "Submit"}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

function ContactDetail({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="flex gap-4">
      <div className="mt-1">{icon}</div>
      <div>
        <h3 className="text-xl font-bold">{title}</h3>
        <p className="text-gray-600 text-sm mt-1 leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}
