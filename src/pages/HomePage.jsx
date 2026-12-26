import { Link } from "react-router-dom";
import { ChevronDown, QrCode } from "lucide-react";
import { buttonClass } from "../components/ui/buttonClass";
import HerbPack from "../components/HerbPack";
import LabTable from "../components/LabTable";
import { mockProducts } from "../data/mockData";
import { formatDate } from "../lib/utils";

const turmeric = mockProducts.B456YZ;

const questions = [
  {
    question: "Is this a live service?",
    answer:
      "No. It is a prototype from Smart India Hackathon 2025. The products, lab results and recalls are sample data, and there is no blockchain or server behind them.",
  },
  {
    question: "How would a code prove a pack is genuine?",
    answer:
      "Each batch gets one record and one code. In the full platform, a fingerprint of that record would sit on a blockchain. If anyone changed the record later, the two would no longer match.",
  },
  {
    question: "What if a batch is recalled?",
    answer:
      "Its page opens with a warning, the reason and what to do with the pack. The Ginseng sample shows how that looks.",
  },
  {
    question: "Can I scan the codes on this page?",
    answer:
      "Yes. Point your phone's camera at any sachet, or use the scanner on the Scan page.",
  },
];

const HomePage = () => (
  <>
    <section className="bg-leaf-50">
      <div className="page grid lg:grid-cols-[1.15fr_1fr] gap-12 lg:gap-16 items-center py-14 md:py-20">
        <div>
          <h1 className="font-display text-6xl md:text-7xl xl:text-8xl leading-[0.95] text-leaf-900">
            Every herb has a story.
          </h1>
          <p className="mt-6 text-xl md:text-2xl leading-snug max-w-lg">
            Scan the code on a pack to see the farm it came from, what the lab
            found and every stop in between.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/scan" className={buttonClass()}>
              <QrCode className="h-5 w-5" aria-hidden="true" />
              Scan a code
            </Link>
            <Link to="/product/B456YZ" className={buttonClass("outline")}>
              See a sample batch
            </Link>
          </div>
        </div>
        <div className="w-full max-w-md lg:justify-self-end lg:rotate-2">
          <HerbPack product={turmeric} large />
        </div>
      </div>
    </section>

    <section className="page py-16 md:py-24">
      <h2 className="heading max-w-2xl">
        Turmeric, from field to shop
      </h2>
      <ol className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8">
        {turmeric.events.map((event) => (
          <li key={event.id} className="border-t-4 border-turmeric-500 pt-4">
            <h3 className="text-xl font-semibold leading-tight">
              {event.locationName}
            </h3>
            <p className="text-soil-600">{formatDate(event.date)}</p>
            <p className="mt-2">{event.description}.</p>
          </li>
        ))}
      </ol>
      <div className="mt-14 grid lg:grid-cols-[1fr_1.6fr] gap-6 lg:gap-16">
        <p className="text-xl max-w-sm">
          The lab results come with their limits, so you can judge the numbers
          yourself.
        </p>
        <LabTable certificates={turmeric.certificates} />
      </div>
    </section>

    <section className="bg-leaf-100">
      <div className="page py-16 md:py-24">
        <h2 className="heading">Pick a pack</h2>
        <p className="mt-3 text-xl max-w-xl">
          Tap one, or scan it with your phone. One is still being tested and one
          has been recalled.
        </p>
        <div className="mt-10 grid sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {Object.values(mockProducts).map((product) => (
            <HerbPack key={product.batchCode} product={product} />
          ))}
        </div>
      </div>
    </section>

    <section className="page py-16 md:py-24 grid lg:grid-cols-[1fr_1.6fr] gap-8 lg:gap-16">
      <div>
        <h2 className="heading">Questions</h2>
        <p className="mt-3 text-lg">
          Something else?{" "}
          <a
            href="https://github.com/AryanJoshi00/SIH25-RootStory/issues"
            target="_blank"
            rel="noreferrer"
            className="link"
          >
            Ask on GitHub
          </a>
          .
        </p>
      </div>
      <div className="border-t border-soil-400">
        {questions.map(({ question, answer }) => (
          <details key={question} className="group border-b border-soil-400">
            <summary className="flex items-center justify-between gap-4 py-4 text-xl font-semibold cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              {question}
              <ChevronDown
                aria-hidden="true"
                className="h-5 w-5 flex-shrink-0 group-open:rotate-180"
              />
            </summary>
            <p className="pb-5 text-lg max-w-prose">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  </>
);

export default HomePage;
