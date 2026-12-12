
import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix Leaflet default markers
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});

// Custom icons
const createCustomIcon = (color) => {
  return L.divIcon({
    className: 'custom-icon',
    html: `<div style="background-color: ${color}; width: 10px; height: 10px; border-radius: 50%; border: 2px solid white;"></div>`,
    iconSize: [15, 15],
    iconAnchor: [8, 8],
  });
};

const cityIcon = createCustomIcon('#C64F35');
const poiIcon = createCustomIcon('#D4A127');
const itineraryIcon = createCustomIcon('#007A9E');

const MapComponent = ({ 
  center = [31.7917, -7.0926],
  zoom = 6,
  markers = [],
  showAllCities = false,
  showAllPOIs = false,
  itineraryPoints = [],
  height = "500px"
}) => {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    // Initialize map
    const map = L.map(mapRef.current).setView(center, zoom);
    
    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    mapInstanceRef.current = map;

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Update markers and content
  useEffect(() => {
    if (!mapInstanceRef.current) return;

    const map = mapInstanceRef.current;
    
    // Clear existing layers
    map.eachLayer((layer) => {
      if (layer instanceof L.Marker || layer instanceof L.Polyline) {
        map.removeLayer(layer);
      }
    });

    // Combine all markers
    let allMarkers = [...markers];
    
    // Add city markers if requested
    if (showAllCities) {
      // We don't have access to cities data here, so we'll skip this for now
      // This would need to be passed as props if needed
    }
    
    // Add POI markers if requested  
    if (showAllPOIs) {
      // We don't have access to POI data here, so we'll skip this for now
      // This would need to be passed as props if needed
    }

    // Add regular markers
    allMarkers.forEach(marker => {
      const leafletMarker = L.marker(marker.position, {
        icon: marker.icon || new L.Icon.Default()
      }).addTo(map);
      
      if (marker.title || marker.description) {
        leafletMarker.bindPopup(`
          <div>
            <h3 style="font-weight: 600; margin: 0 0 4px 0;">${marker.title || ''}</h3>
            ${marker.description ? `<p style="font-size: 14px; margin: 4px 0 0 0; color: #666;">${marker.description}</p>` : ''}
          </div>
        `);
      }
    });

    // Add itinerary polyline
    if (itineraryPoints.length > 0) {
      const positions = itineraryPoints.map(point => point.position);
      L.polyline(positions, {
        color: '#007A9E',
        weight: 3,
        opacity: 0.7,
        dashArray: '5, 10'
      }).addTo(map);

      // Add itinerary markers
      itineraryPoints.forEach((point, index) => {
        const itineraryMarker = L.marker(point.position, {
          icon: itineraryIcon
        }).addTo(map);
        
        itineraryMarker.bindPopup(`
          <div>
            <h3 style="font-weight: 600; margin: 0 0 4px 0;">${point.title}</h3>
            <p style="font-size: 14px; margin: 4px 0 0 0;">Étape ${index + 1}</p>
          </div>
        `);
      });

      // Fit bounds to itinerary
      const bounds = L.latLngBounds(positions);
      map.fitBounds(bounds, { padding: [50, 50] });
    } else {
      // Set view to center if no itinerary
      map.setView(center, zoom);
    }
  }, [markers, showAllCities, showAllPOIs, itineraryPoints, center, zoom]);

  return (
    <div className="map-container" style={{ height, width: '100%' }}>
      <div 
        ref={mapRef} 
        style={{ 
          height: '100%', 
          width: '100%', 
          borderRadius: '0.5rem' 
        }}
      />
    </div>
  );
};

export default MapComponent;
