"use client";
import Image from "next/image";

const HomePageError = () => {
  return (
    <div>
      <Image src={"/error-img.jpg"} width={150} height={100} alt="error pic" />
      <h1>There is a Problem (maybe your VPN)...</h1>
    </div>
  );
};

export default HomePageError;
