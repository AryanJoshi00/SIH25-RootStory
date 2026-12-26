import { Info } from "lucide-react";

const SampleDataNote = ({ className = "" }) => (
  <p
    className={`flex items-start gap-2 rounded-lg bg-white/70 border border-earth-200 px-4 py-3 text-sm text-gray-700 ${className}`}
  >
    <Info className="h-4 w-4 mt-0.5 flex-shrink-0" aria-hidden="true" />
    <span>
      Prototype with sample data. This is not a real product, certificate or
      recall.
    </span>
  </p>
);

export default SampleDataNote;
