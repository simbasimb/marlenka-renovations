import {
  HeroSection,
  ServicesOverview,
  FeaturedProjects,
  ProcessSection,
  TestimonialsSection,
  CTASection,
} from "@/components/home";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesOverview />
      <FeaturedProjects />
      <ProcessSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
