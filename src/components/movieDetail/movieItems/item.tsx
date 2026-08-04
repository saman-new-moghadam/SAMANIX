import { LucideIcon } from "lucide-react";

const Item = ({ Icon }: { Icon: LucideIcon }) => {
  return (
    <div
      className="w-[46px] h-[46px] rounded-full flex items-center justify-center cursor-pointer"
      style={{
        backgroundColor: "var(--vibrantDarkBlue)",
      }}
    >
      {" "}
      <Icon fill="currentColor" size={17} />{" "}
    </div>
  );
};

export default Item;
