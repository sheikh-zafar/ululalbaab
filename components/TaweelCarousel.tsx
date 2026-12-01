"use client";

import React from "react";
import Slider from "react-slick";
import Image from "next/image";
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import localFont from "next/font/local"

const samarkan = localFont({
    src: '../public/font/samarkan.ttf', // Adjust the path based on your file location
    variable: '--font-samarkan',         // Defines a CSS variable name
})

// Slick settings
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
    { title: "Al Arba'oona Nawawiyyah", arabicTitle: "الربعون نواوية", src: "/images/taweel/3.png", link: "https://www.zafarulhasan.com/duroos/dawrah-ilmiyyah-taweel/al-arbaoona-nawawiyyah" },
    { title: "Sharh As-Sunnah", arabicTitle: "شرح السنة", src: "/images/taweel/9.png", link: "https://www.zafarulhasan.com/duroos/dawrah-ilmiyyah-taweel/sharh-as-sunnah" },
    { title: "Bulugh al-Maram", arabicTitle: "بلوغ المرام", src: "/images/taweel/1.png", link: "https://www.zafarulhasan.com/duroos/dawrah-ilmiyyah-taweel/bulugh-al-maram" },
    { title: "Usool ath-Thalathah", arabicTitle: "أصول الثلاثة", src: "/images/taweel/8.png", link: "https://www.zafarulhasan.com/duroos/dawrah-ilmiyyah-taweel/usool-al-thalatha" },
    { title: "Kitab at-Tawheed", arabicTitle: "كتاب التوحيد", src: "/images/taweel/12.png", link: "https://www.zafarulhasan.com/duroos/dawrah-ilmiyyah-taweel/kitab-at-tawheed" },
    { title: "At Targeeb wat Tarheeb Munzari", arabicTitle: "الترغيب و الترهيب", src: "/images/taweel/2.png", link: "https://www.zafarulhasan.com/duroos/dawrah-ilmiyyah-taweel/at-targeeb-wat-tarheeb-muzari" },
    { title: "Shamail al-Muhammadiyah", arabicTitle: "الشمائل المحمدية", src: "/images/taweel/7.png", link: "https://www.zafarulhasan.com/duroos/dawrah-ilmiyyah-taweel/shamail-al-muhammadiyah" },
    { title: "Riyad us-Saliheen", arabicTitle: "رياض الصالحين", src: "/images/taweel/6.png", link: "https://www.zafarulhasan.com/duroos/dawrah-ilmiyyah-taweel/riyad-us-saliheen" },
];

export default function TaweelCarousel() {
    return (
        <div className="xxl:mx-16 xl:mx-16 lg:mx-16 sm:mx-12 md:mx-12 xxs:mx-5 xs:mx-5 s:mx-5 xxl:mt-20 xl:mt-20 lg:mt-20 sm:mt-12 md:mt-12 s:mt-8 xs:mt-8 xxs:mt-8">

            <h2 className={`text-secondarytext xl:text-5xl xxl:text-5xl lg:text-5xl md:text-4xl sm:text-3xl xs:text-3xl xxs:text-3xl s:text-3xl font-extrabold font-poppins ${samarkan.className}`}>
                Dawrah Ilmiyyah Taweel - دورہ علمیہ طویل
            </h2>

            <hr className="bg-bgcolor text-2xl" />
            <Box sx={{ width: "100%", overflow: "hidden" }}>
                <Slider {...settings}>
                    {duroos.map((book, index) => (
                        <Box key={index} textAlign="center" px={0.5} py={2}>
                            <Link href={book.link || "#"} passHref>
                                <Image
                                    alt={book.title}
                                    src={book.src}
                                    width={197}
                                    height={313}
                                    className="border-2 border-gray-400 rounded"
                                    style={{ width: "100%", height: "auto", objectFit: "cover", backgroundColor: "#e0e0e0" }}
                                />
                            </Link>

                            <Typography
                                variant="h6"
                                fontWeight="bold"
                                my={2}
                                color="#6c6c6c"
                                className="xl:text-lg lg:text-lg xxl:text-lg sm:text-lg md:text-lg xs:text-base xxs:text-base s:text-base"
                            >
                                {book.title}
                            </Typography>
                        </Box>
                    ))}
                </Slider>
            </Box>
        </div>
    );
}
