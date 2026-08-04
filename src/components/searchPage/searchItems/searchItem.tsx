type Props = {
  title: string;
  active: boolean;
  count: number;
  handleFilter: ()=> void
};

const SearchItem = ({ title, active, count, handleFilter }: Props) => {
  return (
    <div onClick={handleFilter}
      className={`
        ${active ? "bg-gray-100" : ""} 
        p-2 px-4 flex justify-between 
        items-center cursor-pointer
        ${active ? "hover:bg-gray-50": "hover:bg-gray-100"}
        `}
    >
      <p className={`${active? "font-semibold": ""}`}>{title}</p>
      <span className={`${!active? "bg-gray-100": "bg-white"} text-gray-500 rounded-md min-w-[30px] min-h-[20px] flex items-center justify-center`}>
        {count}
      </span>
    </div>
  );
};

export default SearchItem;
