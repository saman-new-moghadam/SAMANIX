import { Anton } from "next/font/google";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
});

const BlackTmdbButton = ({title}: {title: string}) => {
  return (
    <button
      className={` hover:text-gray-300 cursor-pointer bg-black text-white  p-2 w-[60%] text-md rounded-4xl font-bold ${anton.className} `}
    >
      {title}
    </button>
  );
};

export default BlackTmdbButton;
