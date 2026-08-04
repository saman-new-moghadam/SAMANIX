import Input from "./input";

const HomeCover = () => {
  return (
    <div
      className="
    h-75 bg-[url('/cover1.webp')] bg-cover bg-center bg-no-repeat
    text-white 
     p-12 
    flex items-center
    
    "
    >
      <div className="container-custom">
        <div className="w-full">
          <h1 className="text-5xl font-bold">Welcome.</h1>
          <h3 className="text-2xl font-bold">
            Millions of movies, TV shows and people to discover. Explore now.
          </h3>
          <Input />
        </div>
      </div>
    </div>
  );
};

export default HomeCover;
