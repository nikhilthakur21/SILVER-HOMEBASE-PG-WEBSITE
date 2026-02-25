import { Metadata } from 'next';
import HeroSection from "@/components/Herosection";
import StatsSection from "@/components/StatsSection";
import NearbySection from '@/components/Nearbysection';
import AmenitiesSection from '@/components/Amenitiessection';
import Testimonials from '@/components/Testimonials';
import RoomsSection from '@/components/Roomssection';
import FaqSection from '@/components/FaqSection';


// 1. Metadata: The single most important thing for SEO
export const metadata: Metadata = {
  title: "SILVER HOMEBASE| EXECUTIVE GIRLS PG",
  description: "Luxury co-living for women in Pune. Featuring 24/7 security, designer rooms, and a community of 200+ professionals.",
  keywords: ["Girls PG Pune", "Luxury PG for Women", "Executive Co-living Pune"],
};


export default function HomePage() {
  return (
    <main>
      <section id="hero">
        <HeroSection />
      </section>
      
      <section id="statistics">
          <StatsSection />
      </section>

       <section id="nearby">
          <NearbySection />
      </section>
      <section id="amenities">
          <AmenitiesSection />
      </section>

      <section id="rooms">
        <RoomsSection />
      </section>

      <section id="testimonials">
        <Testimonials />
      </section>

      <section>
        <FaqSection/>
      </section>
     
    </main>
  );
}