import { Link } from "react-router-dom";
import Badge from "./ui/Badge";

// A sample product drawn as its sachet. The QR code is real and opens the same page.
const HerbPack = ({ product, large = false }) => {
  const { batchCode, herbName, hindiName, pack, batchStatus, events } = product;

  return (
    <Link
      to={`/product/${batchCode}`}
      className="group block h-full rounded-md drop-shadow-md"
    >
      <article
        className={`sachet h-full flex flex-col ${large ? "px-5 sm:px-7 py-10" : "px-5 py-8"}`}
        style={{ backgroundColor: pack.background, color: pack.text }}
      >
        <h3
          className={`font-display leading-none ${large ? "text-5xl" : "text-3xl"}`}
        >
          {herbName}
        </h3>
        <p
          lang="hi"
          className={`font-display mt-1 ${large ? "text-3xl" : "text-2xl"}`}
        >
          {hindiName}
        </p>

        <div
          className={`mt-6 bg-white text-soil-900 flex gap-4 ${large ? "items-center p-3 sm:p-5" : "items-center p-3 xl:flex-col xl:items-start xl:gap-2 xl:p-4 xl:flex-1"}`}
        >
          <img
            src={`/qr/${batchCode}.svg`}
            alt={`QR code for ${herbName}, batch ${batchCode}`}
            width="112"
            height="112"
            className={large ? "w-24 h-24 sm:w-36 sm:h-36" : "w-24 h-24 xl:w-36 xl:h-36 xl:-ml-3 xl:-mt-2"}
          />
          <div className="min-w-0">
            <p className="font-semibold text-lg leading-tight">{batchCode}</p>
            <p className="leading-snug mt-1 mb-2">{events[0].locationName}</p>
            <Badge status={batchStatus} />
          </div>
        </div>
        <p className="mt-4 text-lg font-semibold underline underline-offset-4 decoration-1 group-hover:decoration-2">
          Open this batch
        </p>
      </article>
    </Link>
  );
};

export default HerbPack;
