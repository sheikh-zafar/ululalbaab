"use client";

import React from "react";
import Slider from "react-slick";
import Image from "next/image";
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import localFont from "next/font/local";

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
    slidesToShow: 4,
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
    { title: "Isteqamat", src: "/images/aamduroos/mobileview/1.png", link: "https://www.zafarulhasan.com/duroos/aam-duroos/isteqamat" },
    { title: "Dil Ke Amaal", src: "/images/aamduroos/mobileview/2.png", link: "https://www.zafarulhasan.com/duroos/aam-duroos/dil-ke-amaal" },
];

export default function AamDuroos() {
    return (
        <div className="xxl:mx-16 xl:mx-16 lg:mx-16 sm:mx-12 md:mx-12 xxs:mx-5 xs:mx-5 s:mx-5 xxl:mt-20 xl:mt-20 lg:mt-20 sm:mt-12 md:mt-12 s:mt-8 xs:mt-8 xxs:mt-8">
            <h2 className={`text-secondarytext xl:text-5xl xxl:text-5xl lg:text-5xl md:text-4xl sm:text-3xl xs:text-3xl xxs:text-3xl s:text-3xl font-extrabold font-poppins ${samarkan.className}`}>
                Aam Duroos - عام دروس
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
