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
      <a href="#movie-detail-overview">Overview</a>
      <a href="#movie-trailer">Media</a>
      <a href="#social-movie-detail">Fandom</a>
      <a href="#links-movie-detail">Share</a>
    </div>
  );
};

export default SecondNavbar;
