import SectionBanner from "@/components/SectionBanner";
import TestimonialSection from "@/components/TestimonialSection";
import AboutWelcome from "@/components/AboutWelcome";
const page = () => {
  return (
    <div>
      <SectionBanner title="About Us">
        <h1>About Us</h1>
      </SectionBanner>
      <AboutWelcome />
      <TestimonialSection />
    </div>
  );
};

export default page;
