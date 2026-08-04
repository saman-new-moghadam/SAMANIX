import Image from "next/image";

const Emoji = () => {
  const emojiClass =
    "cursor-pointer transition-transform duration-100 ease-in-out hover:scale-125 hover:z-50 bg-black rounded-full p-1";
  return (
    <div className="flex relative w-20 h-10 ">
      <Image
        className={`${emojiClass} absolute left-0 z-0`}
        src={"/emoji/looking-good.svg"}
        width={38}
        height={38}
        alt="looking-good"
      />
      <Image
        className={`${emojiClass} absolute left-6 z-10`}
        src={"/emoji/thats-bad.svg"}
        width={38}
        height={38}
        alt="thats bad"
      />
      <Image
        className={`${emojiClass} absolute left-12 z-20`}
        src={"/emoji/one-of-a-kind.svg"}
        width={38}
        height={38}
        alt="one of a kind"
      />
    </div>
  );
};

export default Emoji;
