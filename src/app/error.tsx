"use client";
import Image from "next/image";
import { useEffect } from "react";

const HomePageError = ({error}: {error: Error}) => {

  useEffect(()=>{
    console.log(error); 
  }, [error])
  return (
    <div>
      <Image src={"/error-img.jpg"} width={150} height={100} alt="error pic" />
      <h1>There is a Problem (maybe your VPN)...</h1>
    </div>
  );
};

export default HomePageError;
