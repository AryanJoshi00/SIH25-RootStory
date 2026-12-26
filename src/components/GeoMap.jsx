import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { roleColor } from "../lib/roles";
import { formatDate } from "../lib/utils";

const GeoMap = ({ events = [], className = "" }) => {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);

  useEffect(() => {
    if (!mapRef.current || events.length === 0) return;

    // Initialize map
    const map = L.map(mapRef.current, {
      scrollWheelZoom: false, // keep page scrolling usable over the map
      dragging: !L.Browser.mobile, // on phones, pinch to move and zoom
    }).setView([20.5937, 78.9629], 5); // Center on India
    mapInstanceRef.current = map;

    // Add tile layer
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    // Create custom icons for different roles
    const createCustomIcon = (role, color) => {
      return L.divIcon({
        className: "custom-div-icon",
        html: `
          <div style="
            background-color: ${color};
            width: 30px;
            height: 30px;
            border-radius: 50%;
            border: 3px solid white;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 14px;
            color: white;
            font-weight: bold;
          ">
            ${role[0]}
          </div>
        `,
        iconSize: [30, 30],
        iconAnchor: [15, 15],
      });
    };

    // Add markers for each event
    const markers = [];
    events.forEach((event) => {
      if (event.lat && event.lng) {
        const marker = L.marker([event.lat, event.lng], {
          icon: createCustomIcon(event.role, roleColor(event.role)),
          alt: `${event.role}: ${event.locationName}`,
          title: `${event.role}: ${event.locationName}`,
        }).addTo(map);

        // Add popup with event details
        const popupContent = `
          <div class="p-2">
            <div class="font-semibold text-sm mb-1">${event.role}</div>
            <div class="text-sm  mb-1">${event.locationName}</div>
            <div class="text-sm ">${formatDate(event.date)}</div>
            ${
              event.description
                ? `<div class="text-sm  mt-1">${event.description}</div>`
                : ""
            }
          </div>
        `;
        marker.bindPopup(popupContent);
        markers.push(marker);
      }
    });

    // Fit map to show all markers
    if (markers.length > 0) {
      const group = new L.featureGroup(markers);
      // No animation: leaving the page mid-animation makes Leaflet throw
      map.fitBounds(group.getBounds(), { padding: [40, 40], animate: false });
    }

    // Cleanup function
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.stop();
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [events]);

  return (
    <div
      className={`relative isolate z-0 rounded-md overflow-hidden border border-soil-200 ${className}`}
    >
      <div ref={mapRef} className="w-full h-full min-h-[inherit]" />
    </div>
  );
};

export default GeoMap;
