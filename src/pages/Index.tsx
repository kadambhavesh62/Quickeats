import React, { useState } from 'react';
import Map from '@/components/Map';
import ControlPanel from '@/components/ControlPanel';
import { dijkstraRoute, tsinghuaRoute, calculateTime } from '@/utils/routing';
import { mockRestaurants, mockCustomers } from '@/data/mockData';
import { toast } from 'sonner';

const Index = () => {
  const [algorithm, setAlgorithm] = useState<'dijkstra' | 'tsinghua'>('dijkstra');
  const [restaurantLocation, setRestaurantLocation] = useState<[number, number] | null>(null);
  const [customerLocation, setCustomerLocation] = useState<[number, number] | null>(null);
  const [route, setRoute] = useState<[number, number][] | null>(null);
  const [routeInfo, setRouteInfo] = useState<{ distance: number; time: number } | null>(null);
  const [pickingMode, setPickingMode] = useState<'restaurant' | 'customer' | null>(null);

  const handlePickRestaurant = () => {
    setPickingMode('restaurant');
    // Pick a random restaurant from Mumbai mock data
    const randomRestaurant = mockRestaurants[Math.floor(Math.random() * mockRestaurants.length)];
    setRestaurantLocation(randomRestaurant.coordinates);
    setPickingMode(null);
    toast.success(`Restaurant set: ${randomRestaurant.name}`);
  };

  const handlePickCustomer = () => {
    setPickingMode('customer');
    // Pick a random customer from Mumbai mock data
    const randomCustomer = mockCustomers[Math.floor(Math.random() * mockCustomers.length)];
    setCustomerLocation(randomCustomer.coordinates);
    setPickingMode(null);
    toast.success(`Customer set: ${randomCustomer.name}`);
  };

  const handleCalculateRoute = async () => {
    if (!restaurantLocation || !customerLocation) {
      toast.error('Please set both locations first');
      return;
    }

    toast.info('Calculating route...');

    try {
      const result = algorithm === 'dijkstra'
        ? await dijkstraRoute(restaurantLocation, customerLocation)
        : await tsinghuaRoute(restaurantLocation, customerLocation);

      setRoute(result.route);
      const time = calculateTime(result.distance, algorithm);
      setRouteInfo({ distance: result.distance, time });
      
      toast.success(`Route calculated using ${algorithm === 'dijkstra' ? "Dijkstra's" : 'Tsinghua'} algorithm!`);
    } catch (error) {
      toast.error('Failed to calculate route');
      console.error('Route calculation error:', error);
    }
  };

  return (
    <div className="flex flex-col md:flex-row h-screen w-full">
      <ControlPanel
        algorithm={algorithm}
        onAlgorithmChange={setAlgorithm}
        onPickRestaurant={handlePickRestaurant}
        onPickCustomer={handlePickCustomer}
        onCalculateRoute={handleCalculateRoute}
        restaurantSet={!!restaurantLocation}
        customerSet={!!customerLocation}
        routeInfo={routeInfo}
      />
      <div className="flex-1">
        <Map
          restaurantLocation={restaurantLocation}
          customerLocation={customerLocation}
          route={route}
        />
      </div>
    </div>
  );
};

export default Index;
