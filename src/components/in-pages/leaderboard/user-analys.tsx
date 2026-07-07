import Image from "next/image";

const UserAnaly = ({
  greenPercent,
  redPercent,
  greenNumber,
  redNumber,
  pic,
  name,
}: {
  greenPercent: string;
  redPercent: string;
  greenNumber: string;
  redNumber: string;
  pic: string;
  name: string;
}) => {
  return (
    <div className="flex">
      <div className="flex items-center">
        <Image
          src={`/users/${pic}`}
          className="rounded-full"
          alt="user pic"
          width={80}
          height={80}
        />
      </div>
      <div className="w-full p-2 flex flex-col justify-center ">
        <h1 className="text-2xl font-bold">{name}</h1>
        <div className="flex items-center gap-2 w-full">
          <div
            style={{ width: `${greenPercent}%` }}
            className={` h-2 bg-linear-to-r from-green-200 to-green-400 rounded-full`}
          ></div>
          <span className="font-bold">{greenNumber}</span>
        </div>

        <div className="flex items-center gap-2 w-full">
          <div
            style={{ width: `${redPercent}%` }}
            className={` h-2 bg-linear-to-r from-red-200 to-red-400 rounded-full`}
          ></div>
          <span className="font-bold">{redNumber}</span>
        </div>
      </div>
    </div>
  );
};

export default UserAnaly;
