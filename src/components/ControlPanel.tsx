import React from 'react';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Navigation, Clock, MapPin } from 'lucide-react';

interface ControlPanelProps {
  algorithm: 'dijkstra' | 'tsinghua';
  onAlgorithmChange: (algorithm: 'dijkstra' | 'tsinghua') => void;
  onPickRestaurant: () => void;
  onPickCustomer: () => void;
  onCalculateRoute: () => void;
  restaurantSet: boolean;
  customerSet: boolean;
  routeInfo: { distance: number; time: number } | null;
}

const ControlPanel = ({
  algorithm,
  onAlgorithmChange,
  onPickRestaurant,
  onPickCustomer,
  onCalculateRoute,
  restaurantSet,
  customerSet,
  routeInfo,
}: ControlPanelProps) => {
  return (
    <div className="w-full md:w-96 bg-card border-r border-border overflow-y-auto">
      <div className="p-6 space-y-6">
        <div>
           <img 
            src="/favicon.ico" 
            alt="Quickeats Logo" 
            className="w-50 h-50 rounded-md object-cover"
  />
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Quickeats
          </h1>
          <p className="text-muted-foreground">
            Deliver More. Earn Faster.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Navigation className="w-5 h-5" />
              Route Selection
            </CardTitle>
            <CardDescription>Choose your routing method</CardDescription>
          </CardHeader>
          <CardContent>
            <RadioGroup
              value={algorithm}
              onValueChange={(value) => onAlgorithmChange(value as 'dijkstra' | 'tsinghua')}
            >
              <div className="flex items-center space-x-2 p-3 rounded-md border border-border hover:bg-secondary/50 transition-colors">
                <RadioGroupItem value="dijkstra" id="dijkstra" />
                <Label htmlFor="dijkstra" className="flex-1 cursor-pointer">
                  <div className="font-semibold">Shortest route(Dijkstra's)</div>
                  <div className="text-xs text-muted-foreground">shortest path</div>
                </Label>
              </div>
              <div className="flex items-center space-x-2 p-3 rounded-md border border-border hover:bg-secondary/50 transition-colors">
                <RadioGroupItem value="tsinghua" id="tsinghua" />
                <Label htmlFor="tsinghua" className="flex-1 cursor-pointer">
                  <div className="font-semibold">Fastest route(Tsinghua)</div>
                  <div className="text-xs text-muted-foreground">Fastest path</div>
                </Label>
              </div>
            </RadioGroup>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Set Locations</CardTitle>
            <CardDescription>Click to select points on the map</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button
              onClick={onPickRestaurant}
              variant={restaurantSet ? 'secondary' : 'default'}
              className="w-full justify-start"
            >
              <MapPin className="w-4 h-4 mr-2" />
              {restaurantSet ? 'Restaurant Set ✓' : 'Pick Restaurant'}
            </Button>
            <Button
              onClick={onPickCustomer}
              variant={customerSet ? 'secondary' : 'default'}
              className="w-full justify-start"
            >
              <MapPin className="w-4 h-4 mr-2" />
              {customerSet ? 'Customer Set ✓' : 'Pick Customer'}
            </Button>
          </CardContent>
        </Card>

        <Button
          onClick={onCalculateRoute}
          disabled={!restaurantSet || !customerSet}
          className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
          size="lg"
        >
          Calculate Route
        </Button>

        {routeInfo && (
          <Card className="bg-primary/5 border-primary/20">
            <CardHeader>
              <CardTitle className="text-lg">Route Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground flex items-center gap-2">
                  <Navigation className="w-4 h-4" />
                  Distance
                </span>
                <span className="font-semibold">{routeInfo.distance.toFixed(2)} km</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Est. Time
                </span>
                <span className="font-semibold">{routeInfo.time} min</span>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default ControlPanel;
