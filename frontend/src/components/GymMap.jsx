import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Dumbbell } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';

// Fix for default Leaflet marker icons missing in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Helper component to auto-pan the map to fit all markers
const MapBounds = ({ gyms }) => {
  const map = useMap();
  
  useEffect(() => {
    if (gyms.length === 0) return;
    
    // Create a LatLngBounds object wrapping all valid gym coordinates
    const bounds = L.latLngBounds(
       gyms.filter(g => g.lat && g.lon).map(g => [g.lat, g.lon])
    );
    
    if (bounds.isValid()) {
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 14 });
    }
  }, [gyms, map]);

  return null;
};

const GymMap = ({ gyms }) => {
  // Center defaults to London or generic if no gyms
  const center = gyms.length > 0 && gyms[0].lat ? [gyms[0].lat, gyms[0].lon] : [51.505, -0.09];

  return (
    <div className="w-full h-[600px] rounded-2xl overflow-hidden border border-[var(--color-border)] shadow-2xl relative z-0">
      <MapContainer center={center} zoom={13} scrollWheelZoom={false} className="w-full h-full">
        {/* Dark theme styled Map Tiles */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/dark_all/{z}/{x}/{y}{r}.png"
        />
        
        <MapBounds gyms={gyms} />

        {gyms.filter(g => g.lat && g.lon).map(gym => (
          <Marker key={gym.id} position={[gym.lat, gym.lon]}>
            <Popup className="custom-popup" closeButton={false} autoPanPadding={[20, 20]}>
              <div className="p-0 m-0 w-48 font-sans">
                 <div className="h-24 w-full bg-cover bg-center rounded-t-lg" style={{ backgroundImage: `url(${gym.image})`}}>
                    <div className="bg-black/40 w-full h-full flex items-end p-2 pb-1">
                       <span className="bg-[var(--color-primary)] text-white font-bold text-xs px-2 py-1 rounded-sm">${gym.price}/mo</span>
                    </div>
                 </div>
                 <div className="p-3 bg-[var(--color-card)] border border-[var(--color-border)] rounded-b-lg">
                    <h3 className="font-bold text-white text-sm mb-1 truncate">{gym.name}</h3>
                    <p className="text-[10px] text-[var(--color-text-muted)] mb-3 flex items-center gap-1 group">
                       ⭐ {gym.rating} / 5
                    </p>
                    <Link to={`/gyms/${gym.id}`} className="block w-full text-center text-xs bg-[var(--color-primary)] hover:bg-[var(--color-primary-focus)] text-white py-1.5 rounded transition-colors text-white !no-underline">
                       View Details
                    </Link>
                 </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
      
      {/* UI Styling for the leaflet popup inside our app */}
      <style dangerouslySetInnerHTML={{__html: `
        .leaflet-popup-content-wrapper { padding: 0; overflow: hidden; background: transparent; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.5); }
        .leaflet-popup-content { margin: 0; line-height: 1.2; }
        .leaflet-popup-tip { background: var(--color-card); border: 1px solid var(--color-border); }
        .leaflet-container { font-family: 'Inter', sans-serif; }
      `}} />
    </div>
  );
};

export default GymMap;
