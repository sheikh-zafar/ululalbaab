"use client";

import React, { useRef } from "react";
import Slider from "react-slick";
import Image from "next/image";
import Link from "next/link";
import { Box, IconButton } from "@mui/material";
import localFont from "next/font/local"
import { Changa, Noto_Nastaliq_Urdu } from "next/font/google";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

const samarkan = localFont({
    src: '../public/font/samarkan.ttf', // Adjust the path based on your file location
    variable: '--font-samarkan',         // Defines a CSS variable name
})

const notoNastaliq = Noto_Nastaliq_Urdu({ subsets: ['latin'], weight: ['700'] });

const changa = Changa({ subsets: ['latin'], weight: ['700'] });

const arrowSx = {
    display: "inline-flex",
    "@media (min-width: 640px)": {
        display: "none",
    },
    "@media (min-width: 768px)": {
        display: "none",
    },
    "@media (min-width: 1280px)": {
        display: "none",
    },
    "@media (min-width: 1536px)": {
        display: "none",
    },

    bgcolor: "#e1b722",
    borderRadius: "0px",
    border: "1px solid black",
    borderBottom: "4px solid #a8840d",
    color: "black",
    width: "48%",
    transition: "all 75ms linear",
    "&:hover": {
        bgcolor: "#ecc335",
        borderBottomColor: "#bfa122",
    },
    "&:active": {
        transform: "translateY(3px)",
        borderBottomWidth: "1px",
    },
};


// Slick settings
const settings = {
    arrows: true,
    pauseOnHover: true,
    infinite: true,
    slidesToShow: 5,
    slidesToScroll: 2,
    autoplay: true,
    autoplaySpeed: 2000,
    responsive: [
        {
            breakpoint: 1024,
            settings: {
                slidesToShow: 3,
                slidesToScroll: 2,
            },
        },
        {
            breakpoint: 600,
            settings: {
                slidesToShow: 2,
                slidesToScroll: 1,
            },
        },
        {
            breakpoint: 480,
            settings: {
                slidesToShow: 2,
                slidesToScroll: 1,
            },
        },
        {
            breakpoint: 320,
            settings: {
                slidesToShow: 2,
                slidesToScroll: 1,
            },
        },
    ],
};

// Book data
const duroos = [
    { title: "Al Arba'oona Nawawiyyah", arabicTitle: "الربعون النواوية", link: "https://www.zafarulhasan.com/duroos/dawrah-ilmiyyah-taweel/al-arbaoona-nawawiyyah" },
    { title: "Sharh As-Sunnah", arabicTitle: "شرح السنة", link: "https://www.zafarulhasan.com/duroos/dawrah-ilmiyyah-taweel/sharh-as-sunnah" },
    { title: "Bulugh al-Maram", arabicTitle: "بلوغ المرام", link: "https://www.zafarulhasan.com/duroos/dawrah-ilmiyyah-taweel/bulugh-al-maram" },
    { title: "Usool ath-Thalathah", arabicTitle: "أصول الثلاثة", link: "https://www.zafarulhasan.com/duroos/dawrah-ilmiyyah-taweel/usool-al-thalatha" },
    { title: "Kitab at-Tawheed", arabicTitle: "كتاب التوحيد", link: "https://www.zafarulhasan.com/duroos/dawrah-ilmiyyah-taweel/kitab-at-tawheed" },
    { title: "At Targeeb wat Tarheeb", arabicTitle: "الترغيب الترهيب", link: "https://www.zafarulhasan.com/duroos/dawrah-ilmiyyah-taweel/at-targeeb-wat-tarheeb-muzari" },
    { title: "Shamail an-Nabiﷺ", arabicTitle: "الشمائل النبي", link: "https://www.zafarulhasan.com/duroos/dawrah-ilmiyyah-taweel/shamail-al-muhammadiyah" },
    { title: "Riyad us-Saliheen", arabicTitle: "رياض الصالحين", link: "https://www.zafarulhasan.com/duroos/dawrah-ilmiyyah-taweel/riyad-us-saliheen" },
];

export default function TaweelCarousel() {
    const sliderRef = useRef<Slider>(null);

    return (
        <div className="xxl:mx-14 xl:mx-14 lg:mx-16 sm:mx-12 md:mx-12 xxs:mx-5 xs:mx-5 s:mx-5 xxl:mt-20 xl:mt-20 lg:mt-20 sm:mt-12 md:mt-12 s:mt-8 xs:mt-8 xxs:mt-8">
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    mb: 2,
                }}
            >
                <h2 className={`text-secondarytext xl:text-5xl xxl:text-5xl lg:text-5xl md:text-4xl sm:text-3xl xs:text-3xl xxs:text-3xl s:text-3xl font-extrabold font-poppins ${samarkan.className}`}>
                    Dawrah Ilmiyyah Taweel دورہ علمیہ طویل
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


            <Slider ref={sliderRef} {...settings}>
                {duroos.map((item, index) => {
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
            <Box sx={{ display: { xs: "flex", lg: "none", padding: "5px" } }} gap={2}>
                <IconButton
                    size="small"
                    sx={{
                        ...arrowSx,
                        borderTopLeftRadius: "10px",
                        borderBottomLeftRadius: "10px"
                    }
                    }
                    onClick={() => sliderRef.current?.slickPrev()}
                >
                    <ChevronLeftIcon />
                </IconButton>
                <IconButton
                    size="small"
                    sx={{
                        ...arrowSx,
                        borderTopRightRadius: "10px",
                        borderBottomRightRadius: "10px",
                    }}
                    onClick={() => sliderRef.current?.slickNext()}
                >
                    <ChevronRightIcon />
                </IconButton>
            </Box>
        </div>
    );
}
