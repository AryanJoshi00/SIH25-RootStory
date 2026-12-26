import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import { buttonClass } from "../components/ui/buttonClass";
import EventTimeline from "../components/EventTimeline";
import GeoMap from "../components/GeoMap";
import LabTable from "../components/LabTable";
import Message from "../components/Message";
import SampleDataNote from "../components/SampleDataNote";
import { mockApi } from "../data/mockData";
import { copyText } from "../lib/utils";

const ProductPage = () => {
  const code = useParams().code.toUpperCase();

  const {
    data: product,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["product", code],
    queryFn: () => mockApi.getProduct(code),
  });

  if (isLoading) {
    return (
      <p role="status" className="page py-24 min-h-[75vh] text-xl">
        Looking up batch {code}
      </p>
    );
  }

  if (error) {
    return (
      <Message
        title="Product not found"
        text={`We have no product with the code ${code}. Check the pack and try again.`}
      >
        <Link to="/scan" className={buttonClass()}>Scan again</Link>
        <Link to="/" className={buttonClass("outline")}>Go home</Link>
      </Message>
    );
  }

  const isRecalled = product.recallStatus === "Recalled";

  const handleCopyHash = async () => {
    try {
      await copyText(product.blockchainHash);
      toast.success("Hash copied");
    } catch {
      toast.error("Could not copy. Select the hash and copy it by hand.");
    }
  };

  return (
    <>
      <header style={{ backgroundColor: product.pack.background, color: product.pack.text }}>
        <div className="page py-12 md:py-16">
          <h1 className="font-display text-[clamp(2.25rem,13vw,6rem)] leading-none">
            {product.herbName}
          </h1>
          <p lang="hi" className="font-display text-3xl md:text-4xl mt-2">
            {product.hindiName}
          </p>
          <p className="mt-5 text-xl flex flex-wrap items-center gap-3">
            Batch {product.batchCode}
            <Badge status={product.batchStatus} />
          </p>
        </div>
      </header>

      {isRecalled && (
        <div role="alert" className="bg-red-100 text-red-900">
          <div className="page py-6 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xl font-semibold max-w-xl">
              This batch has been recalled. Do not use it, and return it to the
              shop.
            </p>
            <Link to={`/recall/${product.batchCode}`} className={buttonClass("danger")}>
              View recall details
            </Link>
          </div>
        </div>
      )}

      <div className="page pt-8">
        <SampleDataNote />
      </div>

      <div className="page py-12 grid lg:grid-cols-2 gap-12 lg:gap-16">
        <section>
          <h2 className="heading mb-8">Journey</h2>
          <EventTimeline events={product.events} />
        </section>
        <section aria-label="Journey map">
          <GeoMap events={product.events} className="h-80 lg:h-full lg:min-h-[28rem]" />
        </section>
      </div>

      <div className="bg-leaf-50">
        <div className="page py-16 grid lg:grid-cols-2 gap-12 lg:gap-16">
          <section>
            <h2 className="heading mb-6">Lab results</h2>
            <LabTable certificates={product.certificates} />
          </section>

          <section>
            <h2 className="heading mb-6">Batch record</h2>
            <dl className="text-lg space-y-4">
              <div>
                <dt className="text-soil-600">Organic certificate</dt>
                <dd>{product.organicCertification}</dd>
              </div>
              <div>
                <dt className="text-soil-600">Sustainability score</dt>
                <dd>{product.sustainabilityScore} out of 100</dd>
              </div>
              <div>
                <dt className="text-soil-600">Blockchain hash</dt>
                <dd className="break-all">{product.blockchainHash}</dd>
              </div>
            </dl>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button variant="outline" onClick={handleCopyHash}>
                Copy hash
              </Button>
              {!isRecalled && (
                <Link to={`/recall/${product.batchCode}`} className={buttonClass("outline")}>
                  Check for recalls
                </Link>
              )}
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default ProductPage;
