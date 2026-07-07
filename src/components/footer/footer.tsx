import Image from "next/image";

const Footer = () => {
  return (
    <div
      className="h-[307px] py-8! text-white mt-4"
      style={{ backgroundColor: "var(--vibrantDarkBlue)" }}
    >
      <div className="flex m-auto w-[880px] gap-5">
        <div className="flex flex-col gap-9">
          <Image
            src="/logo/footer-logo.svg"
            width={130}
            height={93}
            alt="footer-logo"
          />
          <div
            style={{ color: "rgb(1, 180, 225)" }}
            className="bg-white p-3 rounded-lg font-bold w-[200px] text-center "
          >
            Hi saman Moghadam
          </div>
        </div>

        <div className="flex mt-10 gap-7">
          <div>
            <h3 className="text-lg font-bold">THE BASICS</h3>
            <ul className="list-none text-sm">
              <li>About TMDB</li>
              <li>Contact Us</li>
              <li>API Documentation</li>
              <li>API for Business</li>
              <li>System Status</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold">Get Involved</h3>
            <ul className="list-none text-sm">
              <li>Contribution Bible</li>
              <li>Add New Movie</li>
              <li>Add New TV Show</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold">Community</h3>
            <ul className="list-none text-sm">
              <li>Guidelines</li>
              <li>Discussions</li>
              <li>Leaderboard</li>
              <li>Support Forums</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold">Legal</h3>
            <ul className="list-none text-sm">
              <li>Terms of Use</li>
              <li>API Terms of Use</li>
              <li>Privacy Policy</li>
              <li>DMCA Policy</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
