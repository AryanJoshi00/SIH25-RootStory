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
      <figure className="max-w-[280px] mx-auto">
        <img
          src={dashboard}
          alt="App home screen with sample batch counts and recent activity"
          width="612"
          height="1280"
          className="w-full h-auto rounded-2xl border border-soil-400"
        />
        <figcaption className="mt-3 text-soil-600">
          The app's home screen, showing sample numbers
        </figcaption>
      </figure>
    </div>
  </section>
);

export default DownloadAppPage;
