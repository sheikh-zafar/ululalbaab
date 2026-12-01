"use client";

import React, { useRef } from "react";
import Slider from "react-slick";
import Link from "next/link";
import { Box, IconButton } from "@mui/material";
import localFont from "next/font/local";
import { ArrowRightEndOnRectangleIcon } from '@heroicons/react/24/outline';
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { Aref_Ruqaa, Changa, Noto_Nastaliq_Urdu } from "next/font/google";

const samarkan = localFont({
  src: "../public/font/samarkan.ttf",
  variable: "--font-samarkan",
});
const notoNastaliq = Noto_Nastaliq_Urdu({ subsets: ['latin'], weight: ['700'] });
const arefRuqaa = Aref_Ruqaa({
  subsets: ["arabic"], // or ["latin", "arabic"] if you want both
  weight: ["400", "700"], // available weights
  variable: "--font-aref-ruqaa",
  display: "swap",
});
const changa = Changa({ subsets: ['latin'], weight: ['700'] });

const ARABIC_FONT = { fontFamily: "'Amiri', 'Scheherazade New', serif" };

type Status = "completed" | "ongoing";

// completed = blue glow, ongoing = red glow
const STATUS_STYLE: Record<Status, { label: string; dot: string; glow: string }> = {
  completed: {
    label: "Completed",
    dot: "bg-blue-500",
    glow: "shadow-[0_0_8px_3px_rgba(59,130,246,0.75)]",
  },
  ongoing: {
    label: "Ongoing",
    dot: "bg-red-500",
    glow: "shadow-[0_0_8px_3px_rgba(239,68,68,0.75)]",
  },
};

// Aged paper: grain + uneven stains + darkened edges
const PAPER_GRAIN = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.45  0 0 0 0 0.3  0 0 0 0 0.1  0 0 0 0.35 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`;

const PAPER_STYLE: React.CSSProperties = {
  backgroundColor: "#f0e0b6",
  backgroundImage: [
    PAPER_GRAIN,
    "radial-gradient(circle at 20% 15%, rgba(160,110,40,0.25) 0, transparent 35%)",
    "radial-gradient(circle at 80% 85%, rgba(140,90,30,0.30) 0, transparent 40%)",
    "radial-gradient(ellipse at center, rgba(255,245,215,0.6) 0%, rgba(200,160,90,0.35) 100%)",
  ].join(","),
  boxShadow:
    "inset 0 0 40px rgba(120,80,20,0.45), inset 0 0 8px rgba(90,60,10,0.4), 4px 6px 14px rgba(0,0,0,0.25)",
};

const arrowSx = {
  bgcolor: "#e1b722",
  borderRadius: "0px",
  border: "1px solid black",
  borderBottom: "4px solid #a8840d",
  color: "black",
  transition: "all 75ms linear",
  "&:hover": {
    bgcolor: "#ecc335",
    borderBottomColor: "#bfa122"
  },
  "&:active": {
    transform: "translateY(3px)",
    borderBottomWidth: "1px",
  },
};
const settings = {
  arrows: true,
  pauseOnHover: true,
  dots: true,
  infinite: true,
  slidesToShow: 5,
  slidesToScroll: 2,
  autoplay: true,
  autoplaySpeed: 2000,
  responsive: [
    { breakpoint: 1024, settings: { slidesToShow: 3, slidesToScroll: 2 } },
    { breakpoint: 600, settings: { slidesToShow: 2, slidesToScroll: 1 } },
    { breakpoint: 480, settings: { slidesToShow: 2, slidesToScroll: 1 } },
    { breakpoint: 320, settings: { slidesToShow: 2, slidesToScroll: 1 } },
  ],
};

const duroos: {
  title: string;
  arabicTitle: string;
  status: Status;
  nooflessons: string;
  link: string;
}[] = [
    { title: "Dawrah Ilmiyyah Mukhtasar", arabicTitle: "دورہ علمیہ مختصر", nooflessons: "3", status: "ongoing", link: "https://www.zafarulhasan.com/duroos/dawrah-ilmiyyah-mukhtasar" },
    { title: "Dawrah Ilmiyyah Taweel", arabicTitle: "دورہ علمیہ طویل", nooflessons: "8", status: "ongoing", link: "https://www.zafarulhasan.com/duroos/dawrah-ilmiyyah-taweel" },
    { title: "Tafseerul Quran", arabicTitle: "تفسیر القرآن", status: "ongoing", nooflessons: "114", link: "https://www.zafarulhasan.com/duroos/tafseerul-quran" },
    { title: "Jummu'ah Khutbah", arabicTitle: "جمعہ کا خطبہ", status: "ongoing", nooflessons: "", link: "https://www.youtube.com/playlist?list=PLmZP1KIsC-hmuVCpduAT3dMDd-kZG6l4f" },
    { title: "Arkan Al Islam", arabicTitle: "ارکانِ اسلام", status: "completed", nooflessons: "", link: "https://www.zafarulhasan.com/comingsoon" },
    { title: "Mausamiat", arabicTitle: "موسمیات", status: "ongoing", nooflessons: "", link: "https://www.zafarulhasan.com/comingsoon" },
    { title: "Aam Duroos", arabicTitle: "عام دروس", status: "ongoing", nooflessons: "2", link: "https://www.zafarulhasan.com/duroos/aam-duroos" },
    { title: "Sister's section", arabicTitle: "بہنوں کا حصہ", nooflessons: "1", status: "completed", link: "https://www.youtube.com/playlist?list=PLmZP1KIsC-hnxbVOity71qHq_YqO6Ui5G" },
    { title: "Tareeq Ahlul Hadith", arabicTitle: "طارق اہل الحدیث", nooflessons: "", status: "completed", link: "https://www.youtube.com/playlist?list=PLmZP1KIsC-hk2WoPSXBU4SzqgIewOUojt" },
  ];

export default function MainCategory() {
  const sliderRef = useRef<Slider>(null);

  return (
    <div className="xxl:mx-16 xl:mx-16 lg:mx-16 sm:mx-12 md:mx-12 xxs:mx-5 xs:mx-5 s:mx-5 xxl:mt-20 xl:mt-20 lg:mt-20 sm:mt-12 md:mt-12 s:mt-8 xs:mt-8 xxs:mt-8">
      {/* Header row: title on the left, left arrow + right arrow pushed to the right corner */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 2,
        }}
      >
        <h2 className={`text-secondarytext xl:text-5xl xxl:text-5xl lg:text-5xl md:text-4xl sm:text-3xl xs:text-3xl xxs:text-3xl s:text-3xl font-extrabold font-poppins ${samarkan.className}`}>
          Bayanat -  بیانات
        </h2>

        <Box sx={{ display: "flex", gap: 1 }}>
          <IconButton
            size="small"
            sx={arrowSx}
            onClick={() => sliderRef.current?.slickPrev()}
          >
            <ChevronLeftIcon />
          </IconButton>
          <IconButton
            size="small"
            sx={arrowSx}
            onClick={() => sliderRef.current?.slickNext()}
          >
            <ChevronRightIcon />
          </IconButton>
        </Box>
      </Box>

      <hr className="bg-bgcolor text-2xl" />

      <Box sx={{ width: "100%", overflow: "hidden" }}>
        {/* Paper filter + gradient, defined once */}
        <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
          <defs>
            <filter id="old-paper" x="0%" y="0%" width="100%" height="100%">
              <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="5" seed="12" result="noise" />
              <feDiffuseLighting in="noise" lightingColor="#f5ebd6" surfaceScale="1.8" result="light">
                <feDistantLight azimuth="45" elevation="55" />
              </feDiffuseLighting>
              <feBlend in="SourceGraphic" in2="light" mode="multiply" />
            </filter>

            <radialGradient id="aged-vignette" cx="50%" cy="50%" r="70%">
              <stop offset="55%" stopColor="#f2e3c6" stopOpacity="0" />
              <stop offset="100%" stopColor="#b89764" stopOpacity="0.45" />
            </radialGradient>
          </defs>
        </svg>

        <Slider ref={sliderRef} {...settings}>
          {duroos.map((item, index) => {
            const st = STATUS_STYLE[item.status];
            const external = !item.link.includes("zafarulhasan.com");
            return (
              <Box key={index} px={0.5} py={2} textAlign="center">
                <div className="relative mx-auto pt-10 xxs:pt-5 md:pt-2 xs:pt-5 aspect-2/3 w-full max-w-55 bg-white border shadow-md shadow-zafarlogo overflow-hidden rounded-l-sm rounded-r-md">
                  <div className="pointer-events-none absolute inset-y-0 left-0 w-2" />
                  <div className="relative flex h-full flex-col items-center p-3 py-6 text-center">
                    <p
                      dir="rtl"
                      className={`xl:text-2xl xxl:text-2xl md:text-lg xs:text-lg xxs:text-lg leading-snug text-mughal ${notoNastaliq.className}`}
                    >
                      {item.arabicTitle}
                    </p>

                    <h3
                      className={`
                  pt-7 md:pt-5 uppercase font-poppins
                  xl:text-2xl lg:text-lg xxl:text-2xl md:text-sm sm:text-lg
                  xs:text-lg xxs:text-lg s:text-xs ${changa.className}
                `}
                    >
                      {item.title}
                    </h3>

                    <div className="mt-auto flex flex-col w-full items-center">
                      <Link
                        href={item.link || "/"}
                        target={external ? "_blank" : undefined}
                        aria-label={`View ${item.title}`}
                        className="flex h-14 w-14 items-center justify-center rounded-[14px] text-black transition hover:bg-primarytext hover:text-white"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-10 text-zafarlogo shadow-[0_0_8px_3px_rgba(225,183,34,0.75)] rounded-2xl">
                          <path fill-rule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm-4.28 9.22a.75.75 0 0 0 0 1.06l3 3a.75.75 0 1 0 1.06-1.06l-1.72-1.72h5.69a.75.75 0 0 0 0-1.5h-5.69l1.72-1.72a.75.75 0 0 0-1.06-1.06l-3 3Z" clip-rule="evenodd" />
                        </svg>

                      </Link>
                    </div>
                  </div>
                </div>
              </Box>
            );
          })}
        </Slider>
      </Box>
    </div>
  );
}