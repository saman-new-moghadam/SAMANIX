const SecondNavbar = () => {
  return (
    <div
      className="
        h-[46px] bg-white flex
        items-center justify-center
        gap-12 children:cursor-pointer 
        *:cursor-pointer z-10
        overflow-x-auto whitespace-nowrap
      "
    >
      <span>Overview</span>
      <span>Media</span>
      <span>Fandom</span>
      <span>Share</span>
    </div>
  );
};

export default SecondNavbar;
