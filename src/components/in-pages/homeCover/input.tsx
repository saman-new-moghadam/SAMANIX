"use client";

import { useRouter } from "next/navigation";
import { SubmitEvent, useState } from "react";

const Input = () => {
  const [inputValue, setInputValue] = useState(""); 
  const router = useRouter(); 
  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    router.push(`/search/movie?q=${inputValue}`)
  }

  return (
    <form onSubmit={handleSubmit} className="
    bg-white mt-9 p-2
    rounded-full text-gray-600 
    md:flex justify-between items-center 
    hidden 
    ">
      <input
        name="search"
        type="text"
        placeholder="Search For A Movie, Tv, Show, Person..."
        className="outline-0 w-[90%] placeholder:text-gray-900"
        value={inputValue}
        onChange={(e)=> setInputValue(e.currentTarget.value)}
      />

      <button
      
      className="
      text-white bg-linear-to-r from-green-300 to-green-500
       p-2 rounded-3xl
       w-[8%] cursor-pointer
       ">search</button>
    </form>
  );
};

export default Input;
