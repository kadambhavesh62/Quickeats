import React, { useRef, useEffect, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface MapProps {
  restaurantLocation: [number, number] | null;
  customerLocation: [number, number] | null;
  route: [number, number][] | null;
}

const Map = ({ restaurantLocation, customerLocation, route }: MapProps) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.Marker[]>([]);
  const routeLayerRef = useRef<L.LayerGroup | null>(null);
  const searchMarkerRef = useRef<L.Marker | null>(null);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Array<{
    display_name: string;
    lat: string;
    lon: string;
  }>>([]);
  const [isSearching, setIsSearching] = useState(false);

  // Custom restaurant icon
  const restaurantIcon = L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="position: relative;">
        <div style="
          width: 48px;
          height: 48px;
          background: #FF6B35;
          border: 4px solid white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        ">🍔</div>
      </div>
    `,
    iconSize: [48, 48],
    iconAnchor: [24, 24],
  });

  // Custom customer icon
  const customerIcon = L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="position: relative;">
        <div style="
          width: 48px;
          height: 48px;
          background: #4CAF50;
          border: 4px solid white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        ">📍</div>
      </div>
    `,
    iconSize: [48, 48],
    iconAnchor: [24, 24],
  });

  // Arrow icon for navigation
  const createArrowIcon = (rotation: number) => {
    return L.divIcon({
      className: 'arrow-marker',
      html: `
        <div style="
          width: 24px;
          height: 24px;
          background: white;
          border: 2px solid #1976D2;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 6px rgba(0,0,0,0.2);
          transform: rotate(${rotation}deg);
        ">
          <div style="
            width: 0;
            height: 0;
            border-left: 5px solid transparent;
            border-right: 5px solid transparent;
            border-bottom: 10px solid #1976D2;
            transform: translateY(-2px);
          "></div>
        </div>
      `,
      iconSize: [24, 24],
      iconAnchor: [12, 12],
    });
  };

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    // Initialize map
    const map = L.map(mapRef.current, {
      center: [19.0760, 72.8777], // Mumbai, India
      zoom: 13,
      zoomControl: false,
    });

    mapInstanceRef.current = map;

    // Add OpenStreetMap tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    // Add zoom control to top right
    L.control.zoom({ position: 'topright' }).addTo(map);

    // Initialize route layer group
    routeLayerRef.current = L.layerGroup().addTo(map);

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Clear existing markers
    markersRef.current.forEach(marker => marker.remove());
    markersRef.current = [];

    // Clear route layer
    if (routeLayerRef.current) {
      routeLayerRef.current.clearLayers();
    }

    // Add restaurant marker
    if (restaurantLocation) {
      const marker = L.marker([restaurantLocation[1], restaurantLocation[0]], {
        icon: restaurantIcon,
      }).addTo(map);
      markersRef.current.push(marker);
    }

    // Add customer marker
    if (customerLocation) {
      const marker = L.marker([customerLocation[1], customerLocation[0]], {
        icon: customerIcon,
      }).addTo(map);
      markersRef.current.push(marker);
    }

    // Draw route and arrows
    if (route && route.length > 1 && routeLayerRef.current) {
      // Convert route coordinates from [lng, lat] to [lat, lng] for Leaflet
      const latLngs: L.LatLngExpression[] = route.map(coord => [coord[1], coord[0]]);

      // Draw main route line
      const polyline = L.polyline(latLngs, {
        color: '#1976D2',
        weight: 6,
        opacity: 0.8,
        lineJoin: 'round',
        lineCap: 'round',
      }).addTo(routeLayerRef.current);

      // Add lighter overlay
      L.polyline(latLngs, {
        color: '#42A5F5',
        weight: 4,
        opacity: 1,
        lineJoin: 'round',
        lineCap: 'round',
      }).addTo(routeLayerRef.current);

      // Add navigation arrows along the route
      const totalLength = route.length;
      const arrowInterval = Math.max(1, Math.floor(totalLength / 8)); // Show ~8 arrows

      for (let i = arrowInterval; i < totalLength - 1; i += arrowInterval) {
        const start = route[i];
        const end = route[i + 1];
        
        // Calculate bearing/rotation
        const lat1 = start[1] * Math.PI / 180;
        const lat2 = end[1] * Math.PI / 180;
        const dLon = (end[0] - start[0]) * Math.PI / 180;
        
        const y = Math.sin(dLon) * Math.cos(lat2);
        const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLon);
        const bearing = (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;

        const arrowMarker = L.marker([start[1], start[0]], {
          icon: createArrowIcon(bearing),
          interactive: false,
        }).addTo(routeLayerRef.current);
        
        markersRef.current.push(arrowMarker);
      }

      // Fit map to show entire route
      map.fitBounds(polyline.getBounds(), { padding: [50, 50] });
    } else if (restaurantLocation && customerLocation) {
      // Fit map to show both markers
      const bounds = L.latLngBounds([
        [restaurantLocation[1], restaurantLocation[0]],
        [customerLocation[1], customerLocation[0]],
      ]);
      map.fitBounds(bounds, { padding: [50, 50] });
    } else if (restaurantLocation) {
      map.setView([restaurantLocation[1], restaurantLocation[0]], 13);
    } else if (customerLocation) {
      map.setView([customerLocation[1], customerLocation[0]], 13);
    }
  }, [restaurantLocation, customerLocation, route]);

  const handleSearch = async () => {
    if (!searchQuery.trim() || !mapInstanceRef.current) return;
    
    setIsSearching(true);
    try {
      // Use Nominatim API for geocoding (free, no API key required)
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          searchQuery + ', Mumbai, India'
        )}&limit=5`
      );
      
      const data = await response.json();
      setSearchResults(data);
      
      if (data.length > 0) {
        const result = data[0];
        const lat = parseFloat(result.lat);
        const lon = parseFloat(result.lon);
        
        // Clear previous search marker
        if (searchMarkerRef.current) {
          searchMarkerRef.current.remove();
        }
        
        // Create search result marker
        const searchIcon = L.divIcon({
          className: 'custom-marker',
          html: `
            <div style="position: relative;">
              <div style="
                width: 40px;
                height: 40px;
                background: #9C27B0;
                border: 3px solid white;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 20px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.3);
              ">📍</div>
            </div>
          `,
          iconSize: [40, 40],
          iconAnchor: [20, 20],
        });
        
        searchMarkerRef.current = L.marker([lat, lon], {
          icon: searchIcon,
        }).addTo(mapInstanceRef.current);
        
        searchMarkerRef.current.bindPopup(`<b>${result.display_name}</b>`).openPopup();
        
        // Zoom to the location
        mapInstanceRef.current.setView([lat, lon], 15, {
          animate: true,
        });
      }
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setIsSearching(false);
    }
  };

  const handleResultClick = (result: typeof searchResults[0]) => {
    if (!mapInstanceRef.current) return;
    
    const lat = parseFloat(result.lat);
    const lon = parseFloat(result.lon);
    
    // Clear previous search marker
    if (searchMarkerRef.current) {
      searchMarkerRef.current.remove();
    }
    
    // Create search result marker
    const searchIcon = L.divIcon({
      className: 'custom-marker',
      html: `
        <div style="position: relative;">
          <div style="
            width: 40px;
            height: 40px;
            background: #9C27B0;
            border: 3px solid white;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 20px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
          ">📍</div>
        </div>
      `,
      iconSize: [40, 40],
      iconAnchor: [20, 20],
    });
    
    searchMarkerRef.current = L.marker([lat, lon], {
      icon: searchIcon,
    }).addTo(mapInstanceRef.current);
    
    searchMarkerRef.current.bindPopup(`<b>${result.display_name}</b>`).openPopup();
    
    // Zoom to the location
    mapInstanceRef.current.setView([lat, lon], 15, {
      animate: true,
    });
    
    // Clear search results
    setSearchResults([]);
    setSearchQuery(result.display_name);
  };

  return (
    <div className="relative w-full h-full bg-secondary/10">
      <div ref={mapRef} className="w-full h-full rounded-lg" />

      {/* Search Bar */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 w-full max-w-md px-4 z-[1000]">
        <div className="bg-card/95 backdrop-blur border border-border rounded-lg shadow-lg p-3">
          <div className="flex gap-2">
            <Input
              type="text"
              placeholder="Search locations in Mumbai..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              className="flex-1"
            />
            <Button 
              onClick={handleSearch}
              disabled={isSearching || !searchQuery.trim()}
              size="icon"
            >
              <Search className="h-4 w-4" />
            </Button>
          </div>
          
          {/* Search Results Dropdown */}
          {searchResults.length > 0 && (
            <div className="mt-2 max-h-48 overflow-y-auto space-y-1">
              {searchResults.map((result, index) => (
                <button
                  key={index}
                  onClick={() => handleResultClick(result)}
                  className="w-full text-left px-3 py-2 text-sm hover:bg-accent rounded transition-colors"
                >
                  {result.display_name}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-card/95 backdrop-blur border border-border rounded-lg shadow-lg p-4 text-sm z-[1000]">
        <h3 className="font-semibold mb-3 text-foreground flex items-center gap-2">
          <span className="text-primary">●</span> Legend
        </h3>
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 bg-[#FF6B35] rounded-full flex items-center justify-center shadow-md">🍔</div>
            <span className="text-muted-foreground">Restaurant</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 bg-[#4CAF50] rounded-full flex items-center justify-center shadow-md">📍</div>
            <span className="text-muted-foreground">Customer</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 bg-[#42A5F5] rounded flex items-center justify-center shadow-sm">
              <svg width="14" height="14" viewBox="0 0 12 12" fill="white">
                <path d="M6 0 L2 4 L2 2 L0 2 L0 6 L2 6 L2 4 L6 8 L6 0 Z" transform="rotate(90 6 4)" />
              </svg>
            </div>
            <span className="text-muted-foreground">Route Direction</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 bg-[#9C27B0] rounded-full flex items-center justify-center shadow-md">📍</div>
            <span className="text-muted-foreground">Search Result</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Map;
