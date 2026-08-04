import { SearchIcon } from "lucide-react";

const SearchItem = ({title}: {title: string}) => {
  return (
    <div
    className="
        flex items-center gap-4 border-gray-200
        border-t hover:bg-gray-200 
        cursor-pointer pl-7 lg:pl-37.5 p-1 text-[15px]
        
    "
    >
      <SearchIcon size={15}/>
      <div>{title}</div>
    </div>
  );
};

export default SearchItem;
