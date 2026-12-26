import { useNavigate } from "react-router-dom";
import { Leaf } from "lucide-react";
import Button from "../components/ui/Button";

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[70vh] bg-earth-50 flex items-center justify-center py-16 px-4">
      <div className="text-center">
        <Leaf className="h-16 w-16 text-herb-700 mx-auto mb-4" />
        <h1 className="text-3xl font-display font-bold text-earth-900 mb-4">
          Page Not Found
        </h1>
        <p className="text-gray-600 mb-8">
          This page does not exist or has moved.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Button onClick={() => navigate("/")}>Go Home</Button>
          <Button variant="outline" onClick={() => navigate("/scan")}>
            Scan a Product
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
