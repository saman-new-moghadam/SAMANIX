"use client";

const Input = () => {
  return (
    <div className="
    bg-white mt-9 p-2
    rounded-full text-gray-600 
    flex justify-between items-center
    ">
      <input
        type="text"
        placeholder="Search For A Movie, Tv, Show, Person..."
        className="outline-0 w-[90%] placeholder:text-gray-900"
      />

      <button
      className="
      text-white bg-linear-to-r from-green-300 to-green-500
       p-2 rounded-3xl
       w-[8%] cursor-pointer
       ">search</button>
    </div>
  );
};

export default Input;
