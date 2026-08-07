import Image from "next/image";

const Footer = () => {
  return (
    <footer
      className="mt-4 py-8 text-white"
      style={{ backgroundColor: "var(--vibrantDarkBlue)" }}
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 lg:flex-row lg:items-start lg:justify-between">

        <div className="flex flex-col items-center gap-8 lg:items-end">
          <Image
            src="/logo/footer-logo.svg"
            width={130}
            height={93}
            alt="footer-logo"
          />

          <button
            className="w-full max-w-[200px] rounded-lg bg-white px-4 py-3 text-center font-bold"
            style={{ color: "rgb(1,180,225)" }}
          >
            Hi Saman Moghadam
          </button>
        </div>

        {/* Links */}
        <div className="grid text-center md:text-left flex-1 grid-cols-2 gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <h3 className="mb-3 text-lg font-bold">THE BASICS</h3>
            <ul className="space-y-1 text-sm">
              <li>About TMDB</li>
              <li>Contact Us</li>
              <li>API Documentation</li>
              <li>API for Business</li>
              <li>System Status</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-lg font-bold">Get Involved</h3>
            <ul className="space-y-1 text-sm">
              <li>Contribution Bible</li>
              <li>Add New Movie</li>
              <li>Add New TV Show</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-lg font-bold">Community</h3>
            <ul className="space-y-1 text-sm">
              <li>Guidelines</li>
              <li>Discussions</li>
              <li>Leaderboard</li>
              <li>Support Forums</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-lg font-bold">Legal</h3>
            <ul className="space-y-1 text-sm">
              <li>Terms of Use</li>
              <li>API Terms of Use</li>
              <li>Privacy Policy</li>
              <li>DMCA Policy</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;