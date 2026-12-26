import { mockProducts, mockRecalls } from "../data/mockData";

const products = Object.values(mockProducts);
const stops = products.flatMap((p) => p.events).length;
const results = products.flatMap((p) => p.certificates).length;
const recalls = Object.keys(mockRecalls).length;

const team = [
  { name: "Pranjal Chaudhari", role: "Team leader, full stack" },
  { name: "Arshad Shaikh", role: "React Native app" },
  { name: "Aryan Joshi", role: "Web front end, UI/UX" },
  { name: "Bhavik Thakkar", role: "Blockchain, Hyperledger Fabric" },
  { name: "Brahmi Matey", role: "AI integration, full stack" },
  { name: "Mrunal Shah", role: "Team co-ordinator" },
];

const AboutPage = () => (
  <>
    <section className="bg-leaf-50">
      <div className="page py-14 md:py-20">
        <h1 className="font-display text-5xl md:text-7xl leading-none text-leaf-900 max-w-4xl">
          Fake herbs are hard to spot
        </h1>
        <div className="mt-8 grid md:grid-cols-2 gap-6 md:gap-12 text-xl max-w-4xl">
          <p>
            Once a root is dried and ground, nobody can tell by looking where it
            grew, or what was mixed into it on the way.
          </p>
          <p>
            RootStory gives each batch one record. The farmer, the processor, the
            lab and the distributor add to it, and anyone holding the pack can
            read it.
          </p>
        </div>
      </div>
    </section>

    <section className="page py-16 md:py-24 grid lg:grid-cols-[1fr_1.6fr] gap-8 lg:gap-16">
      <div>
        <h2 className="heading">The team</h2>
        <p className="mt-3 text-lg max-w-sm">
          Six of us built this for the Ministry of Ayush challenge at Smart India
          Hackathon 2025.
        </p>
      </div>
      <ul className="border-t border-soil-400 text-lg">
        {team.map(({ name, role }) => (
          <li
            key={name}
            className="border-b border-soil-200 py-3 grid sm:grid-cols-2 gap-x-6"
          >
            <span className="font-semibold text-xl">{name}</span>
            <span className="text-soil-600">{role}</span>
          </li>
        ))}
      </ul>
    </section>

    <section className="bg-leaf-100">
      <div className="page py-16 md:py-24 grid lg:grid-cols-[1fr_1.6fr] gap-8 lg:gap-16">
        <h2 className="heading">How much is real</h2>
        <div className="text-lg max-w-prose space-y-5">
          <p>
            The scanner, the maps and the pages work. The data does not describe
            anything real: {products.length} sample products, {stops} stops,{" "}
            {results} lab results and {recalls} recall, all made up for the demo.
          </p>
          <p>
            This site runs on React, with Leaflet for the maps and ZXing to read
            QR codes.
          </p>
          <p>
            The full platform is designed around Node.js, Express, Go, MongoDB
            and a blockchain ledger, packaged with Docker for Red Hat OpenShift.
            None of that is connected here.
          </p>
        </div>
      </div>
    </section>
  </>
);

export default AboutPage;
