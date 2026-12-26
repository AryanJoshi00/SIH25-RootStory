import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Camera } from "lucide-react";
import Button from "../components/ui/Button";
import QRScanner from "../components/QRScanner";
import { mockProducts } from "../data/mockData";
import { extractCode } from "../lib/utils";

const ScanPage = () => {
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [hasCamera, setHasCamera] = useState(true);
  const [manualCode, setManualCode] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const checkCamera = async () => {
      try {
        const devices = await navigator.mediaDevices.enumerateDevices();
        setHasCamera(devices.some((device) => device.kind === "videoinput"));
      } catch {
        setHasCamera(false);
      }
    };

    checkCamera();
  }, []);

  const handleScan = (code) => {
    setIsScannerOpen(false);
    navigate(`/product/${code}`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const code = extractCode(manualCode);

    if (!code) {
      setError("Enter a code like A123XY: one letter, three numbers, two letters.");
    } else if (!mockProducts[code]) {
      setError(`No product found for ${code}. Try one of the sample codes.`);
    } else {
      navigate(`/product/${code}`);
    }
  };

  const chooseCode = (code) => {
    setManualCode(code);
    setError("");
  };

  return (
    <section className="bg-leaf-50 min-h-[75vh]">
      <div className="page py-14 md:py-20">
        <h1 className="font-display text-5xl md:text-7xl leading-none text-leaf-900">
          Scan a code
        </h1>

        <div className="mt-10 grid lg:grid-cols-2 gap-12 lg:gap-20">
          <div className="min-w-0">
            {hasCamera ? (
              <>
                <p className="text-xl mb-5 max-w-md">
                  Hold the QR code flat, in good light, and fill the frame with
                  it.
                </p>
                <Button onClick={() => setIsScannerOpen(true)}>
                  <Camera className="w-5 h-5" aria-hidden="true" />
                  Open camera
                </Button>
              </>
            ) : (
              <p className="text-xl max-w-md">
                We can't find a camera on this device. Type the code instead.
              </p>
            )}

            <form onSubmit={handleSubmit} className="mt-10 max-w-md">
              <label htmlFor="manualCode" className="block text-lg font-semibold mb-2">
                Or type the code printed on the pack
              </label>
              <div className="flex flex-wrap gap-3">
                <input
                  type="text"
                  id="manualCode"
                  value={manualCode}
                  onChange={(e) => chooseCode(e.target.value)}
                  placeholder="A123XY"
                  className="flex-1 min-w-0 w-24 px-4 py-2.5 text-lg bg-white border border-soil-400 rounded-md placeholder:text-soil-400"
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? "manualCodeError" : undefined}
                  autoCapitalize="characters"
                  autoComplete="off"
                  spellCheck={false}
                />
                <Button type="submit" variant="outline">
                  Find batch
                </Button>
              </div>
              {error && (
                <p id="manualCodeError" role="alert" className="mt-2 text-lg text-red-800">
                  {error}
                </p>
              )}
            </form>
          </div>

          <div>
            <h2 className="text-2xl font-semibold">No pack to hand?</h2>
            <p className="text-lg mt-1 mb-4">Fill in one of these sample codes.</p>
            <ul className="border-t border-soil-400">
              {Object.values(mockProducts).map((product) => (
                <li key={product.batchCode} className="border-b border-soil-200">
                  <button
                    type="button"
                    onClick={() => chooseCode(product.batchCode)}
                    className="w-full flex gap-x-4 flex-wrap py-3 text-left text-lg hover:bg-leaf-100"
                  >
                    <span className="font-semibold w-24">{product.batchCode}</span>
                    <span>{product.herbName}</span>
                    <span lang="hi" className="text-soil-600">{product.hindiName}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <QRScanner
        isOpen={isScannerOpen}
        onScan={handleScan}
        onClose={() => setIsScannerOpen(false)}
      />
    </section>
  );
};

export default ScanPage;
