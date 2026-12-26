import { Link } from "react-router-dom";
import { buttonClass } from "../components/ui/buttonClass";
import dashboard from "../assets/AppDashboard.jpg";

const DownloadAppPage = () => (
  <section className="bg-leaf-50">
    <div className="page py-14 md:py-20 grid md:grid-cols-[1.3fr_1fr] gap-12 items-center">
      <div>
        <h1 className="font-display text-5xl md:text-7xl leading-none text-leaf-900">
          The mobile app
        </h1>
        <p className="mt-6 text-xl max-w-md">
          We also made a phone app for the hackathon. Its download is no longer
          available, but this site does the same job in your phone's browser.
        </p>
        <Link to="/scan" className={buttonClass("primary", "mt-8")}>
          Scan a code here
        </Link>
      </div>
      <figure className="w-full max-w-[290px] mx-auto">
        {/* Phone body, with side buttons and a camera in the status bar */}
        <div className="relative rounded-[2.75rem] bg-[#1b1b1d] p-2.5 shadow-2xl ring-1 ring-inset ring-white/20">
          <span className="absolute -left-[3px] top-24 h-10 w-[3px] rounded-l bg-[#1b1b1d]" />
          <span className="absolute -left-[3px] top-36 h-10 w-[3px] rounded-l bg-[#1b1b1d]" />
          <span className="absolute -right-[3px] top-28 h-16 w-[3px] rounded-r bg-[#1b1b1d]" />
          <div className="overflow-hidden rounded-[2.15rem]" style={{ backgroundColor: "#386641" }}>
            <div className="flex h-8 items-center justify-center">
              <span className="h-5 w-20 rounded-full bg-black" />
            </div>
            <img
              src={dashboard}
              alt="App home screen with sample batch counts and recent activity"
              width="612"
              height="1280"
              className="block w-full h-auto"
            />
          </div>
        </div>
        <figcaption className="mt-5 text-center text-soil-600">
          The app's home screen, showing sample numbers
        </figcaption>
      </figure>
    </div>
  </section>
);

export default DownloadAppPage;
