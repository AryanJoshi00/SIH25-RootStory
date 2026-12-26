import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  QrCode,
  Shield,
  Map,
  ArrowRight,
  HelpCircle,
  Leaf,
  Lock,
  Sparkles,
  TestTube,
  ChevronDown,
  AlertTriangle,
} from "lucide-react";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import { mockProducts } from "../data/mockData";

const FeatureCard = ({ icon, title, description, delay = 0, gradient = "bg-gradient-herbal" }) => {
  const Icon = icon;
  return (
    <div
      className="card p-8 text-center group hover:scale-105 transition-all duration-500"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className={`w-16 h-16 mx-auto mb-6 ${gradient} rounded-2xl flex items-center justify-center group-hover:animate-glow`}>
        <Icon className="w-8 h-8 text-white" />
      </div>
      <h3 className="text-xl font-nunito font-semibold text-gray-900 mb-4">
        {title}
      </h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
};

const HomePage = () => {
  const [openIndex, setOpenIndex] = useState(-1);
  const navigate = useNavigate();

  const features = [
    {
      icon: QrCode,
      title: "Quick Scan",
      description:
        "Point your camera at the QR code on a pack, or type its code, to open the product's record.",
      delay: 0,
      gradient: "bg-gradient-to-br from-blue-500 to-blue-600",
    },
    {
      icon: Map,
      title: "Farm to Shelf",
      description:
        "Follow each stop, from the farmer to the distributor, on a timeline and a map.",
      delay: 200,
      gradient: "bg-gradient-to-br from-emerald-500 to-emerald-600",
    },
    {
      icon: TestTube,
      title: "Lab Results",
      description:
        "See each test, its result and its limit: purity, pesticides, DNA, heavy metals and more.",
      delay: 400,
      gradient: "bg-gradient-to-br from-amber-500 to-amber-600",
    },
    {
      icon: Lock,
      title: "Blockchain Design",
      description:
        "Each batch has its own hash, so in the full platform any change to a record would show.",
      delay: 600,
      gradient: "bg-gradient-to-br from-slate-700 to-slate-800",
    },
  ];

  const faqs = [
    {
      question: "Is this a live service?",
      answer:
        "No. RootStory is a prototype built for Smart India Hackathon 2025. The products, lab results, recalls and hashes are sample data, and no live blockchain or backend is connected.",
      icon: HelpCircle,
    },
    {
      question: "How would QR codes verify authenticity?",
      answer:
        "Each pack carries a code for its batch. Scanning it opens the batch record: where the herb was grown, who processed it and what the lab found. In the full platform, that record would be checked against a hash stored on a blockchain.",
      icon: QrCode,
    },
    {
      question: "What lab tests can I see?",
      answer:
        "The sample products show results such as moisture, pesticide residue, DNA authentication, heavy metals and microbial checks. Each one lists the measured value next to its limit.",
      icon: TestTube,
    },
    {
      question: "How does a blockchain help prevent tampering?",
      answer:
        "Each entry is cryptographically linked to the one before it. Changing an old entry breaks every link after it, so tampering is easy to spot.",
      icon: Shield,
    },
    {
      question: "What happens if a product is recalled?",
      answer:
        "Its page shows a recall alert with the reason, the affected products and what to do next. Try the sample code D999XX to see one.",
      icon: AlertTriangle,
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[calc(100vh-4rem)] py-16 flex items-center justify-center bg-herb-50 overflow-hidden">
        {/* Clean Background with Subtle Pattern */}
        <div className="absolute inset-0 bg-herb-50"></div>

        {/* Minimal Organic Shapes */}
        <div className="absolute top-0 left-0 w-[600px] h-[600px] organic-shape bg-herb-100/30 animate-organic-drift"></div>
        <div
          className="absolute bottom-0 right-0 w-[400px] h-[400px] organic-shape bg-mint-100/25 animate-organic-drift"
          style={{ animationDelay: "4s" }}
        ></div>

        {/* Subtle Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #32B768 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        ></div>

        {/* Floating Botanical Elements - Enhanced */}
        <div className="absolute top-20 right-1/4 text-herb-400/40 animate-float">
          <Leaf className="h-16 w-16" />
        </div>
        <div
          className="absolute top-1/3 left-8 text-mint-400/35 animate-float"
          style={{ animationDelay: "2s" }}
        >
          <Leaf className="h-12 w-12" />
        </div>
        <div
          className="absolute bottom-1/4 right-1/3 text-amber-400/40 animate-float"
          style={{ animationDelay: "4s" }}
        >
          <Leaf className="h-14 w-14" />
        </div>
        <div
          className="absolute top-1/2 right-8 text-herb-400/30 animate-float"
          style={{ animationDelay: "6s" }}
        >
          <Leaf className="h-8 w-8" />
        </div>
        <div
          className="absolute bottom-20 right-1/4 text-mint-400/25 animate-float"
          style={{ animationDelay: "8s" }}
        >
          <Leaf className="h-10 w-10" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10 px-4">
          <div className="text-center max-w-5xl mx-auto">
            {/* Enhanced Typography with Text Shadow */}
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-black mb-8 text-herb-800 leading-tight md:whitespace-nowrap">
              <span className="block md:inline">Rooted.</span>
              <span className="block md:inline"> Verified.</span>
              <span className="block md:inline"> Authentic.</span>
            </h1>

            <p className="text-3xl md:text-4xl font-display font-bold text-herb-800 mb-6 leading-tight">
              ✨ Every Herb Has a Story. Discover Yours.
            </p>

            <p className="text-xl md:text-2xl text-herb-800 mb-12 leading-relaxed max-w-4xl mx-auto font-light">
              Follow every step of your herb's journey, from the farm to the shelf.
            </p>

            {/* Enhanced CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
              <button
                onClick={() => navigate("/scan")}
                className="btn-scan flex items-center space-x-3 px-8 py-4 text-lg font-semibold group"
              >
                <QrCode className="h-6 w-6 group-hover:scale-110 transition-transform duration-200" />
                <span>Scan QR Code</span>
                <Sparkles className="h-5 w-5 group-hover:rotate-12 transition-transform duration-200" />
              </button>

              <Button
                variant="secondary"
                size="lg"
                onClick={() => navigate("/about")}
                className="flex items-center space-x-3 px-8 py-4 text-lg font-semibold group"
              >
                <span>Learn more</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
              </Button>
            </div>

            {/* Enhanced Trust Indicators */}
            <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-12">
              <div className="flex flex-col items-center space-y-4 text-herb-800 group">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300">
                  <Map className="h-6 w-6 text-white" />
                </div>
                <div className="text-center">
                  <div className="font-semibold text-herb-800">
                    Traceable Source
                  </div>
                  <div className="text-sm text-herb-800">Farm to shelf</div>
                </div>
              </div>
              <div className="flex flex-col items-center space-y-4 text-herb-800 group">
                <div className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300">
                  <Shield className="h-6 w-6 text-white" />
                </div>
                <div className="text-center">
                  <div className="font-semibold text-herb-800">
                    Tamper-Evident
                  </div>
                  <div className="text-sm text-herb-800">Blockchain design</div>
                </div>
              </div>
              <div className="flex flex-col items-center space-y-4 text-herb-800 group">
                <div className="w-12 h-12 bg-emerald-600 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300">
                  <Leaf className="h-6 w-6 text-white" />
                </div>
                <div className="text-center">
                  <div className="font-semibold text-herb-800">
                    Lab Tested
                  </div>
                  <div className="text-sm text-herb-800">Results you can read</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose RootStory Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-nunito font-bold text-gray-900 mb-6">
              Why Choose RootStory?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See where a herb came from, who handled it and what the lab
              found, all from one code on the pack.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <FeatureCard
                  key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                delay={feature.delay}
                gradient={feature.gradient}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Try It Now Section */}
      <section className="py-16 px-6 relative herbal-gradient-bg overflow-visible">

        <div className="max-w-7xl mx-auto relative z-10 overflow-visible">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-display font-black mb-6 text-herb-900">
              Try It Now
            </h2>
            <p className="text-xl md:text-2xl text-herb-800 font-light">
              Open one of these sample products
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.values(mockProducts).map((product) => (
              <Link
                key={product.batchCode}
                to={`/product/${product.batchCode}`}
                className="bg-white/90 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:scale-105 transition-all duration-500 group relative overflow-hidden shadow-xl"
              >
                {/* Animated Border */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-herb-500/20 via-mint-500/20 to-amber-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-herb-500 to-herb-600 rounded-xl flex items-center justify-center shadow-2xl transition-all duration-300 group-hover:scale-105">
                      <QrCode className="h-8 w-8 text-white" />
                    </div>
                    <Badge status={product.batchStatus}>
                      {product.batchStatus}
                    </Badge>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {product.herbName}
                  </h3>
                  <p className="text-gray-600 mb-3 font-mono text-sm">
                    Code: {product.batchCode}
                  </p>
                  <p className="text-gray-700 text-sm">
                    From {product.events[0].locationName}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-nunito font-bold text-gray-900 mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              How RootStory works, and what is real in this prototype
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const Icon = faq.icon;
              const isOpen = openIndex === index;

              return (
              <div
                key={index}
                  className="card !p-2 sm:!p-6 border border-gray-200 overflow-hidden transition-all duration-300 hover:shadow-lg"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${index}`}
                    className="w-full px-4 py-4 text-left flex items-center justify-between group hover:bg-gray-50 transition-colors duration-200"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0 w-10 h-10 bg-herbal-green/10 rounded-lg flex items-center justify-center group-hover:bg-herbal-green/20 transition-colors duration-200">
                        <Icon className="w-5 h-5 text-herbal-green" />
                    </div>
                      <h3 className="text-lg font-nunito font-semibold text-gray-900 group-hover:text-herbal-green transition-colors duration-200">
                      {faq.question}
                    </h3>
                    </div>
                    <ChevronDown
                      className={`flex-shrink-0 w-5 h-5 text-gray-500 transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-herbal-green" : ""
                      }`}
                    />
                  </button>

                  <div
                    id={`faq-${index}`}
                    inert={!isOpen}
                    className={`overflow-hidden transition-all duration-300 ${
                      isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <div className="px-4 pb-4">
                      <div className="sm:pl-14">
                        <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
                </div>
              );
            })}
          </div>

          {/* Additional Help */}
          <div className="mt-12 text-center">
            <div className="rounded-2xl p-8 text-white" style={{ backgroundImage: 'linear-gradient(135deg, #1A6932 0%, #228344 100%)' }}>
              <h3 className="text-2xl font-nunito font-bold mb-4">
                Still have questions?
              </h3>
              <p className="text-white mb-6">
                The code is open source. Ask a question or report a problem on
                GitHub.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="https://github.com/AryanJoshi00/SIH25-RootStory/issues"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-white text-herb-800 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-300"
                >
                  Ask on GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;