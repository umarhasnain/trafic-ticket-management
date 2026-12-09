
// "use client";

// import Link from "next/link";
// import Image from "next/image";

// export default function Hero() {
//   return (
//     <section className="relative isolate min-h-[650px] w-full overflow-hidden bg-[#dcecf5] lg:min-h-[760px]">

//       {/* Background Video */}
//       <video
//         autoPlay
//         muted
//         loop
//         playsInline
//         aria-hidden="true"
//         className="absolute inset-0 z-0 h-full w-full object-cover object-center"
//       >
//         <source
//           src="/assets/video/Traffic-Video-Header.mp4"
//           type="video/mp4"
//         />
//       </video>

//       {/* Overall Subtle Contrast */}
//       <div className="pointer-events-none absolute inset-0 z-[1] bg-[#061b2b]/0" />

//       {/* Left Side - Skyline Contrast */}
//       <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#061b2b]/25 via-[#061b2b]/5 to-transparent" />

//       {/* Right Side - Soft White Gradient */}
//       <div className="pointer-events-none absolute inset-0 z-[3] bg-gradient-to-l from-white/65 via-white/15 to-transparent" />

//       {/* Top Dark Overlay - Navbar Visibility */}
//       <div className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-32 bg-gradient-to-b from-[#061b2b]/5 via-[#061b2b]/35 to-transparent" />

//       {/* Bottom Subtle Overlay */}
//       <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[4] h-32 bg-gradient-to-t from-black/15 to-transparent" />

//       {/* Hero Content */}
//       <div className="relative z-2 mx-auto flex min-h-[650px] max-w-[1600px] items-center justify-end px-5 pb-10 pt-28 sm:px-8 lg:min-h-[760px] lg:px-12 lg:pt-20">

//         <div className="w-full max-w-[550px] text-center lg:text-right">

//           {/* TLF Logo */}
//           <div
//             className="mb-5 flex justify-center lg:justify-end"
//             data-aos="fade-down"
//           >
//             <Image
//               src="/assets/images/tlf-logo-3d.png"
//               alt="The Traffic Law Firm - Here to Defend You"
//               width={320}
//               height={180}
//               priority
//               className="h-auto w-[190px] object-contain drop-shadow-xl sm:w-[230px] lg:w-[285px]"
//             />
//           </div>

//           {/* Attorney Name */}
//           <h1
//             className="mb-5 text-2xl font-bold text-[#071d32] drop-shadow-sm sm:text-3xl lg:text-[36px]"
//             data-aos="fade-up"
//           >
//             Lizette Benitez, Esq.
//           </h1>

//           {/* Get Legal Help Button */}
//           <div
//             className="mb-5 flex justify-center lg:justify-end"
//             data-aos="fade-up"
//           >
//             <Link
//               href="/submit-ticket"
//               className="inline-flex items-center justify-center bg-[#071d32] px-7 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-lg transition-all duration-300 hover:bg-[#F5C542] hover:text-[#071d32]"
//             >
//               Get Legal Help
//             </Link>
//           </div>

//           {/* Experience Text */}
//           <p
//             className="text-3xl font-bold uppercase leading-[1.35] tracking-wide text-[#071d32] drop-shadow-sm sm:text-xl"
//             data-aos="fade-up"
//           >
//             Over 30 Years
//             <br />
//             Of Dedicated Legal
//             <br />
//             Representation
//             <br />
//             <span className="text-[#A56B00]">
//               For Drivers
//             </span>
//             <br />
//             In Miami and South Florida.
//           </p>

//         </div>
//       </div>

//       {/* Bottom Gold Border */}
//       <div className="absolute bottom-0 left-0 z-20 h-[3px] w-full bg-brand-gold" />

//     </section>
//   );
// }



"use client";

import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative isolate min-h-[650px] w-full overflow-hidden bg-[#dcecf5] lg:min-h-[760px]">

      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        className="absolute inset-0 z-0 h-full w-full object-cover object-center"
      >
        <source
          src="/assets/video/Traffic-Video-Header.mp4"
          type="video/mp4"
        />
      </video>

      {/* Background Overlays - Always Behind Content */}

      {/* Subtle Overall Contrast */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[#061b2b]/5" />

      {/* Left Side - Natural Skyline Contrast */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#061b2b]/25 via-[#061b2b]/5 to-transparent" />

      {/* Right Side - White Background Shade Only */}
      <div className="pointer-events-none absolute inset-y-0 right-0 z-[1] w-full bg-gradient-to-l from-white/75 via-white/45 to-transparent sm:w-[75%] lg:w-[65%]" />

      {/* Top - Subtle Dark Shade for Navbar */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-28 bg-gradient-to-b from-[#061b2b]/55 via-[#061b2b]/20 to-transparent" />

      {/* Bottom - Subtle Background Shade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-24 bg-gradient-to-t from-black/15 to-transparent" />

      {/* Hero Content - Always Above All Background Overlays */}
      <div className="relative z-10 mx-auto flex min-h-[650px] max-w-[1600px] items-center justify-end px-5 pb-10 pt-28 sm:px-8 lg:min-h-[760px] lg:px-12 lg:pt-20">

        <div className="w-full max-w-[550px] text-center lg:text-right">

          {/* TLF Logo */}
          <div
            className="mb-4 flex justify-center lg:justify-end"
            data-aos="fade-down"
          >
            <Image
              src="/assets/images/tlf-new-logo.png"
              alt="The Traffic Law Firm - Here to Defend You"
              width={320}
              height={180}
              priority
              className="h-auto w-[190px] object-contain drop-shadow-xl sm:w-[230px] lg:w-[285px]"
            />
          </div>

          {/* Attorney Name */}
          <h1
            className="mb-5 text-2xl font-bold tracking-wide text-[#071d32] sm:text-3xl lg:text-[36px]"
            data-aos="fade-up"
          >
            Lizette Benitez, Esq.
          </h1>

          {/* Get Legal Help Button */}
          <div
            className="mb-5 flex justify-center lg:justify-end"
            data-aos="fade-up"
          >
            <Link
              href="/submit-ticket"
              className="inline-flex items-center justify-center bg-[#071d32] px-7 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-lg transition-all duration-300 hover:bg-[#F5C542] hover:text-[#071d32]"
            >
              Get Legal Help
            </Link>
          </div>

          {/* Experience Text */}
          <p
            className="text-lg font-bold uppercase leading-[1.35] tracking-wide text-[#071d32] sm:text-xl lg:text-2xl"
            data-aos="fade-up"
          >
            Over 30 Years
            <br />
            Of Dedicated Legal
            <br />
            Representation
            <br />
            <span className="text-[#A56B00]">
              For Drivers
            </span>
            <br />
            In Miami and South Florida.
          </p>

        </div>
      </div>

      {/* Bottom Gold Border */}
      <div className="pointer-events-none absolute bottom-0 left-0 z-20 h-[3px] w-full bg-brand-gold" />

    </section>
  );
}
