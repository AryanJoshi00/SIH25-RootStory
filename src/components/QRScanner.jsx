import { useState, useRef, useEffect } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { BrowserMultiFormatReader } from "@zxing/browser";
import { Camera, X, AlertCircle } from "lucide-react";
import Button from "./ui/Button";
import { extractCode } from "../lib/utils";

const cameraErrorMessage = (err) => {
  if (err?.name === "NotAllowedError") {
    return "Please allow camera access in your browser settings to scan QR codes.";
  }
  if (err?.name === "NotFoundError") {
    return "No camera was found on this device.";
  }
  return "The camera could not be started. It may be in use by another app.";
};

// Mounted only while the dialog is open, so unmounting always frees the camera
const CameraView = ({ onScan, onClose }) => {
  const [status, setStatus] = useState("starting"); // starting | scanning | error
  const [message, setMessage] = useState("");
  const [attempt, setAttempt] = useState(0);
  const videoRef = useRef(null);
  const onScanRef = useRef(onScan);

  useEffect(() => {
    onScanRef.current = onScan;
  }, [onScan]);

  useEffect(() => {
    let cancelled = false;
    let controls = null;

    const start = async () => {
      try {
        if (!navigator.mediaDevices?.getUserMedia) {
          throw new Error("Camera API not supported");
        }
        const active = await new BrowserMultiFormatReader().decodeFromConstraints(
          { video: { facingMode: "environment" } }, // back camera on phones
          videoRef.current,
          (result) => {
            if (!result || cancelled) return;
            const code = extractCode(result.getText());
            if (code) {
              cancelled = true;
              controls?.stop();
              onScanRef.current(code);
            } else {
              setMessage("That code is not a RootStory product code.");
            }
          }
        );
        controls = active;
        if (cancelled) {
          active.stop();
          return;
        }
        setStatus("scanning");
      } catch (err) {
        if (cancelled) return;
        setMessage(cameraErrorMessage(err));
        setStatus("error");
      }
    };

    start();

    return () => {
      cancelled = true;
      controls?.stop();
    };
  }, [attempt]);

  const handleRetry = () => {
    setMessage("");
    setStatus("starting");
    setAttempt((n) => n + 1);
  };

  if (status === "error") {
    return (
      <div className="text-center py-8" role="alert">
        <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-earth-900 mb-2">
          Camera Not Available
        </h3>
        <p className="text-gray-600 mb-6">
          {message} You can also type the code by hand.
        </p>
        <div className="flex gap-3 justify-center">
          <Button onClick={onClose} variant="outline">
            Close
          </Button>
          <Button onClick={handleRetry} variant="primary">
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Camera Preview */}
      <div className="relative bg-gray-900 rounded-lg overflow-hidden aspect-square max-h-[50vh] w-full">
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          playsInline
          muted
        />
        {status === "scanning" && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-3/5 aspect-square border-4 border-emerald-500 rounded-lg animate-pulse"></div>
          </div>
        )}
      </div>

      {/* Instructions */}
      <div className="text-center" role="status">
        <Camera className="h-8 w-8 text-emerald-600 mx-auto mb-2" />
        <p className="text-sm text-gray-600">
          {message ||
            (status === "scanning"
              ? "Position the QR code within the frame to scan"
              : "Starting camera...")}
        </p>
      </div>

      <Button onClick={onClose} variant="outline" className="w-full">
        Cancel
      </Button>
    </div>
  );
};

const QRScanner = ({ onScan, onClose, isOpen = false }) => (
  <Dialog.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-[60] bg-black/75" />
      <Dialog.Content
        aria-describedby={undefined}
        className="fixed left-1/2 top-1/2 z-[60] -translate-x-1/2 -translate-y-1/2 bg-white rounded-xl max-w-md w-[calc(100%-2rem)] max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between p-4 border-b border-earth-200">
          <Dialog.Title className="text-lg font-semibold text-earth-900">
            Scan QR Code
          </Dialog.Title>
          <Dialog.Close
            aria-label="Close scanner"
            className="p-3 hover:bg-earth-100 rounded-lg transition-colors"
          >
            <X className="h-5 w-5" />
          </Dialog.Close>
        </div>
        <div className="p-4">
          <CameraView onScan={onScan} onClose={onClose} />
        </div>
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>
);

export default QRScanner;
