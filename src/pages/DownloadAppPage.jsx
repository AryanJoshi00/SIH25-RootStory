import { useNavigate } from "react-router-dom";
import { Map, QrCode, Smartphone } from "lucide-react";
import RSDashboard from "../assets/AppDashboard.jpg";

const DownloadAppPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#f9fdfb] flex items-center justify-center py-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        {/* Page Title */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-herb-800 mb-4">
            RootStory Mobile App
          </h1>
          <p className="text-xl text-herb-800 max-w-2xl mx-auto">
            The team also made a mobile app for the hackathon. The download is no longer available, but the web demo works in your phone's browser.
          </p>
        </div>

        {/* App Screenshot Card */}
        <div className="mb-8">
          <div className="max-w-sm mx-auto w-[90%] md:w-auto">
            {/* iPhone Frame */}
            <div className="relative bg-black rounded-[3rem] p-2 shadow-2xl">
              {/* Screen */}
              <div className="bg-black rounded-[2.5rem] p-1">
                {/* Notch */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-10"></div>
                {/* Screen Content */}
                <div className="bg-white rounded-[2.25rem] overflow-hidden">
                  <img 
                    src={RSDashboard} 
                    alt="RootStory app dashboard with sample batch numbers and recent activity"
                    width="612"
                    height="1280" 
                    className="w-full h-auto"
                  />
                </div>
              </div>
              {/* Home Indicator */}
              <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-white/30 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="mb-8">
          <button
            onClick={() => navigate("/scan")}
            className="bg-herb-700 hover:bg-herb-800 text-white font-semibold py-3 px-6 rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-lg flex items-center space-x-3 mx-auto"
          >
            <QrCode className="h-5 w-5" />
            <span>Try the web demo</span>
          </button>
        </div>

        {/* Features List */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <div className="bg-white/50 backdrop-blur-sm rounded-lg p-6 border border-herb-200/30">
            <div className="w-12 h-12 bg-herb-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <QrCode className="h-6 w-6 text-herb-800" />
            </div>
            <h2 className="text-lg font-semibold text-herb-800 mb-2">Scan or Type</h2>
            <p className="text-herb-800 text-sm">Use your camera or enter a sample code</p>
          </div>
          
          <div className="bg-white/50 backdrop-blur-sm rounded-lg p-6 border border-herb-200/30">
            <div className="w-12 h-12 bg-mint-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Smartphone className="h-6 w-6 text-mint-600" />
            </div>
            <h2 className="text-lg font-semibold text-herb-800 mb-2">Nothing to Install</h2>
            <p className="text-herb-800 text-sm">Opens in any modern phone browser</p>
          </div>
          
          <div className="bg-white/50 backdrop-blur-sm rounded-lg p-6 border border-herb-200/30">
            <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Map className="h-6 w-6 text-amber-700" />
            </div>
            <h2 className="text-lg font-semibold text-herb-800 mb-2">Full Journey</h2>
            <p className="text-herb-800 text-sm">Timeline, map and lab results for each batch</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DownloadAppPage;
