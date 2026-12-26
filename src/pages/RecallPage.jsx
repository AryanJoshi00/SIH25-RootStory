import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { buttonClass } from "../components/ui/buttonClass";
import Message from "../components/Message";
import SampleDataNote from "../components/SampleDataNote";
import { mockApi } from "../data/mockData";
import { formatDate } from "../lib/utils";

const RecallPage = () => {
  const batchCode = useParams().batchCode.toUpperCase();

  const {
    data: recall,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["recall", batchCode],
    queryFn: () => mockApi.getRecall(batchCode),
  });

  if (isLoading) {
    return (
      <p role="status" className="page py-24 min-h-[75vh] text-xl">
        Checking batch {batchCode}
      </p>
    );
  }

  if (error) {
    return (
      <Message
        title="Batch not found"
        text={`We have no record of batch ${batchCode}, so we can't say whether it was recalled. Check the code and try again.`}
      >
        <Link to="/scan" className={buttonClass()}>Scan again</Link>
        <Link to="/" className={buttonClass("outline")}>Go home</Link>
      </Message>
    );
  }

  const isRecalled = recall.recallStatus === "Recalled";

  return (
    <>
      <header className={isRecalled ? "bg-red-800 text-white" : "bg-leaf-700 text-white"}>
        <div className="page py-12 md:py-16">
          <h1 className="font-display text-5xl md:text-7xl leading-none">
            {isRecalled ? "Recalled" : "No recall found"}
          </h1>
          <p className="mt-5 text-xl max-w-xl">
            {isRecalled
              ? `Do not use ${recall.herbName} from batch ${batchCode}.`
              : `Batch ${batchCode} has not been recalled.`}
          </p>
        </div>
      </header>

      <div className="page py-12 space-y-10">
        {isRecalled && (
          <dl className="text-xl grid md:grid-cols-2 gap-x-16 gap-y-6 max-w-4xl">
            <div>
              <dt className="text-soil-600 text-lg">What to do</dt>
              <dd>{recall.instructions}</dd>
            </div>
            <div>
              <dt className="text-soil-600 text-lg">Reason</dt>
              <dd>{recall.recallReason}</dd>
            </div>
            <div>
              <dt className="text-soil-600 text-lg">Affected packs</dt>
              {recall.affectedProducts.map((product) => (
                <dd key={product}>{product}</dd>
              ))}
            </div>
            <div>
              <dt className="text-soil-600 text-lg">Recalled on</dt>
              <dd>{formatDate(recall.recallDate)}</dd>
            </div>
          </dl>
        )}

        <div className="flex flex-wrap gap-3">
          <Link to={`/product/${batchCode}`} className={buttonClass()}>
            View the batch
          </Link>
          <Link to="/scan" className={buttonClass("outline")}>
            Check another code
          </Link>
        </div>
        <SampleDataNote />
      </div>
    </>
  );
};

export default RecallPage;
