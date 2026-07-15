import SectionBanner from "@/components/SectionBanner";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function Page() {
  const items = [
  {
    value: "item-1",
    trigger: "What types of signage do you provide?",
    content:
      "Sign Pro Ltd. specializes in a wide range of signage solutions, including LED lighting signs, acrylic signs, stainless steel signs, channel letter signs, office signs, directional signs, branding banners, roll-up banners, and customized indoor and outdoor signage for businesses of all sizes.",
  },
  {
    value: "item-2",
    trigger: "Do you offer custom sign design services?",
    content:
      "Yes. We provide complete custom signage solutions, from concept and design to production and installation. Our team works closely with clients to create signs that match their brand identity, business goals, and installation requirements.",
  },
  {
    value: "item-3",
    trigger: "How long does it take to complete a signage project?",
    content:
      "Project timelines depend on the size, design complexity, and materials used. Standard signage projects are typically completed within 5–10 business days, while larger custom or illuminated signage may require additional time. We will provide a clear timeline before production begins.",
  },
  {
    value: "item-4",
    trigger: "Do you provide installation services?",
    content:
      "Absolutely. Our experienced installation team ensures your signage is securely and professionally installed. We handle indoor and outdoor installations for retail stores, offices, commercial buildings, restaurants, and other business locations.",
  },
  {
    value: "item-5",
    trigger: "How can I request a quotation?",
    content:
      "Getting a quote is simple. Contact us by phone, email, or through our website with your project details, preferred sign type, dimensions, and installation location. Our team will review your requirements and provide a competitive quotation as quickly as possible.",
  },
];
  return (
    <div>
      <SectionBanner title="FAQ">
        <h1>FAQ</h1>
      </SectionBanner>
      <div className="max-w-3xl mx-auto p-8 bg-white min-h-[70vh]">
        <Accordion type="single" collapsible className="w-full">
          {items.map((item) => (
            <AccordionItem key={item.value} value={item.value}>
              <AccordionTrigger className="text-lg font-medium cursor-pointer hover:no-underline hover:text-gray-500">
                {item.trigger}
              </AccordionTrigger>
              <AccordionContent>{item.content}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
}
