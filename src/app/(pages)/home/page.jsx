// import Footer from '@/components/layout/Footer'
// import Navbar from '@/components/layout/Navbar'
// import CTABanner from '@/components/sections/CTABanner'
// import FAQ from '@/components/sections/FAQ'
// import Hero from '@/components/sections/Hero'
// import HowItWorks from '@/components/sections/HowItWorks'
// import ImageBanner from '@/components/sections/ImageBanner'
// import Statistics from '@/components/sections/Statistics'
// import Testimonials from '@/components/sections/Testimonials'
// import TrustBadges from '@/components/sections/TrustBadges'
// import ViolationCategories from '@/components/sections/ViolationCategories'
// import WhyChooseUs from '@/components/sections/WhyChooseUs'
// import FloatingCTA from '@/components/shared/FloatingCTA'
// import MobileBottomBar from '@/components/shared/MobileBottomBar'
// // import StickyRibbon from '@/components/shared/StickyRibbon'
// import React from 'react'

// const Home = () => {
//   return (
//     <div>
//       {/* <Navbar /> */}
//       <Hero />

//       {/* <StickyRibbon /> */}
//       <TrustBadges />

//       <HowItWorks />

//       <ViolationCategories />
//       <WhyChooseUs />

//       <Statistics />

//       <Testimonials />
//      <ImageBanner />
//       <FAQ />

//       <CTABanner />
//       <FloatingCTA />
//       {/* <Footer /> */}

//       <MobileBottomBar />
//     </div>
//   )
// }

// export default Home



import Hero from "@/components/sections/Hero";
import TrustBadges from "@/components/sections/TrustBadges";
import HowItWorks from "@/components/sections/HowItWorks";
import ViolationCategories from "@/components/sections/ViolationCategories";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Statistics from "@/components/sections/Statistics";
import Testimonials from "@/components/sections/Testimonials";
import ImageBanner from "@/components/sections/ImageBanner";
import FAQ from "@/components/sections/FAQ";
import CTABanner from "@/components/sections/CTABanner";
import FloatingCTA from "@/components/shared/FloatingCTA";
import MobileBottomBar from "@/components/shared/MobileBottomBar";

export default function Home() {
  return (
    <main className="min-h-screen w-full overflow-hidden">
      <Hero />
      <TrustBadges />
      <HowItWorks />
      <ViolationCategories />
      <WhyChooseUs />
      <Statistics />
      <Testimonials />
      <ImageBanner />
      <FAQ />
      <CTABanner />
      <FloatingCTA />
      <MobileBottomBar />
    </main>
  );
}
