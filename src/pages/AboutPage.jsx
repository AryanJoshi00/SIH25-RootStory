import {
  Leaf,
  Shield,
  Globe,
  Users,
  Zap,
  TestTube,
} from "lucide-react";
import { mockProducts, mockRecalls } from "../data/mockData";

const products = Object.values(mockProducts);
const demoCounts = [
  { label: "Sample Products", value: products.length },
  { label: "Journey Stops", value: products.flatMap((p) => p.events).length },
  { label: "Lab Results", value: products.flatMap((p) => p.certificates).length },
  { label: "Sample Recall", value: Object.keys(mockRecalls).length },
];

const About = () => {
  const team = [
    {
      name: "Arshad Shaikh",
      role: "React Native App Developer",
      description:
        "Expert in mobile app development and cross-platform solutions",
    },
    {
      name: "Aryan Joshi",
      role: "React Web Developer, UI/UX Developer",
      description:
        "Specialist in modern web technologies and user experience design",
    },
    {
      name: "Bhavik Thakkar",
      role: "Blockchain / Hyperledger Fabric Specialist",
      description:
        "Expert in distributed systems and blockchain technology implementation",
    },
    {
      name: "Brahmi Matey",
      role: "AI Integrator, Full Stack Developer",
      description:
        "AI and machine learning integration specialist with full-stack expertise",
    },
    {
      name: "Mrunal Shah",
      role: "Team Co-ordinator",
      description: "Valuable team member contributing to project success",
    },
    {
      name: "Pranjal Chaudhari",
      role: "Team Leader, Full Stack Developer",
      description:
        "Project leader with comprehensive full-stack development expertise",
    },
  ];

  const techStack = [
    { name: "React", icon: "⚛️", description: "Frontend Framework" },
    { name: "Express.js", icon: "🚀", description: "Backend Framework" },
    { name: "Node.js", icon: "🟢", description: "Backend Runtime" },
    { name: "Go", icon: "🔵", description: "Programming Language" },
    { name: "MongoDB", icon: "🍃", description: "Database" },
    { name: "Blockchain", icon: "⛓️", description: "Distributed Ledger" },
    { name: "Docker", icon: "🐳", description: "Containerization" },
    { name: "FHIR", icon: "🏥", description: "Healthcare Standards" },
    { name: "REST API", icon: "🔗", description: "API Integration" },
    { name: "Red Hat OpenShift", icon: "☁️", description: "Cloud Platform" },
  ];

  const highlights = [
    {
      icon: Shield,
      title: "Blockchain Security",
      description: "Linked records, designed so that tampering shows",
    },
    {
      icon: Leaf,
      title: "Transparency",
      description: "Every step of the supply chain in one place",
    },
    {
      icon: Globe,
      title: "Sustainability",
      description: "Promoting eco-friendly and ethical farming practices",
    },
    {
      icon: Users,
      title: "Community",
      description: "Connecting the people who grow herbs with the people who use them",
    },
  ];

  return (
    <div className="min-h-screen bg-neutral-warm">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-herb-700 to-herb-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
            About ROOTSTORY
          </h1>
          <p className="text-xl md:text-2xl text-white max-w-4xl mx-auto leading-relaxed">
            We want anyone to be able to check where an Ayurvedic herb came from,
            who handled it and what the lab found.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
              Our Mission
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Fake and contaminated herbs are hard to spot. ROOTSTORY is our idea
              for fixing that: one record per batch, from farm to shelf, that
              anyone can open by scanning a code.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {highlights.map((highlight, index) => {
              const Icon = highlight.icon;
              return (
                <div
                  key={index}
                  className="card p-6 text-center group hover:scale-105 transition-all duration-300"
                >
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-herb-500 to-herb-600 rounded-2xl flex items-center justify-center group-hover:animate-glow">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-display font-semibold text-gray-900 mb-3">
                    {highlight.title}
                  </h3>
                  <p className="text-gray-600">{highlight.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Demo contents */}
      <section className="py-20 bg-herb-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              What's in the Demo
            </h2>
            <p className="text-xl text-white">
              RootStory is a prototype. Everything you can open here is sample
              data.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {demoCounts.map(({ label, value }) => (
              <div key={label} className="text-center">
                <div className="text-4xl md:text-5xl font-bold mb-2">{value}</div>
                <div className="text-white">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
              Meet the Team Behind the Magic
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              We are six innovators, dreamers, and problem-solvers who came
              together to turn a vision into reality for the Ministry of Ayush –
              SIH 2025 challenge. United by curiosity, caffeine, and a shared
              passion for technology and Ayurveda, we've woven together code,
              design, and blockchain wizardry to build a solution that traces
              every herb from farm to formulation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="card p-6 text-center group hover:scale-105 transition-all duration-300"
              >
                <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-herb-500 to-herb-600 rounded-full flex items-center justify-center">
                  <Users className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-xl font-display font-semibold text-gray-900 mb-2">
                  {member.name}
                </h3>
                <div className="text-herb-700 font-medium mb-3">
                  {member.role}
                </div>
                <p className="text-gray-600 text-sm">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="py-20 bg-neutral-warm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
              Technology Stack
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              This demo runs on React alone. The rest is the stack for the full
              platform.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {techStack.map((tech, index) => (
              <div
                key={index}
                className="card !p-4 sm:!p-6 text-center group hover:scale-105 transition-all duration-300 w-36 sm:w-48"
              >
                <div className="text-4xl mb-3">{tech.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {tech.name}
                </h3>
                <p className="text-sm text-gray-600">{tech.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do at ROOTSTORY
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="card p-8">
              <div className="w-12 h-12 bg-herb-500/10 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-herb-700" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Trust & Transparency
              </h3>
              <p className="text-gray-600">
                Every step of the supply chain should be recorded, and anyone
                should be able to check it.
              </p>
            </div>

            <div className="card p-8">
              <div className="w-12 h-12 bg-herb-500/10 rounded-lg flex items-center justify-center mb-4">
                <Leaf className="w-6 h-6 text-herb-700" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Sustainability
              </h3>
              <p className="text-gray-600">
                Buyers should be able to see how a herb was grown and choose
                farms that look after their land.
              </p>
            </div>

            <div className="card p-8">
              <div className="w-12 h-12 bg-herb-500/10 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-herb-700" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Community
              </h3>
              <p className="text-gray-600">
                Farmers, manufacturers and consumers should all work from the
                same record.
              </p>
            </div>

            <div className="card p-8">
              <div className="w-12 h-12 bg-herb-500/10 rounded-lg flex items-center justify-center mb-4">
                <TestTube className="w-6 h-6 text-herb-700" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Quality
              </h3>
              <p className="text-gray-600">
                Lab results belong next to the product, with the limit shown
                beside each value.
              </p>
            </div>

            <div className="card p-8">
              <div className="w-12 h-12 bg-herb-500/10 rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-herb-700" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Innovation
              </h3>
              <p className="text-gray-600">
                New technology can support traditional Ayurvedic practice
                without replacing it.
              </p>
            </div>

            <div className="card p-8">
              <div className="w-12 h-12 bg-herb-500/10 rounded-lg flex items-center justify-center mb-4">
                <Globe className="w-6 h-6 text-herb-700" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Global Impact
              </h3>
              <p className="text-gray-600">
                Good records can help authentic Ayurvedic herbs earn trust
                beyond India.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;