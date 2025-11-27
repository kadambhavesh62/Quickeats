import React, { useState, useEffect } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface EarningsData {
  date: string;
  total_earnings: number;
  total_incentives: number;
  completed_orders_count: number;
}

const PartnerEarnings: React.FC = () => {
  const { partnerId } = useParams<{ partnerId: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const [earnings, setEarnings] = useState<EarningsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [date, setDate] = useState(searchParams.get("date") || new Date().toISOString().split("T")[0]);

  const fetchEarnings = async (targetDate: string) => {
    if (!partnerId) {
      toast.error("Partner ID is required");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(
        `http://localhost:4000/api/partners/${partnerId}/earnings?date=${targetDate}`
      );

      if (!res.ok) {
        throw new Error("Failed to fetch earnings");
      }

      const data = await res.json();
      setEarnings(data);
    } catch (err: any) {
      toast.error(err.message || "Failed to load earnings");
      setEarnings(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEarnings(date);
  }, [partnerId, date]);

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newDate = e.target.value;
    setDate(newDate);
    setSearchParams({ date: newDate });
    fetchEarnings(newDate);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Earnings</h1>
          <p className="text-muted-foreground">View your daily earnings and performance</p>
        </div>

        <div className="mb-6">
          <Label htmlFor="date" className="mb-2 block">Select Date</Label>
          <div className="flex gap-2">
            <Input
              id="date"
              type="date"
              value={date}
              onChange={handleDateChange}
              className="max-w-xs"
            />
            <Button
              variant="outline"
              onClick={() => {
                const today = new Date().toISOString().split("T")[0];
                setDate(today);
                setSearchParams({ date: today });
                fetchEarnings(today);
              }}
            >
              Today
            </Button>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Loading earnings...</p>
          </div>
        ) : earnings ? (
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-medium">Total Daily Earnings</CardTitle>
                <CardDescription>Earnings for {new Date(earnings.date).toLocaleDateString("en-IN", { 
                  weekday: "long", 
                  year: "numeric", 
                  month: "long", 
                  day: "numeric" 
                })}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-600">
                  {formatCurrency(earnings.total_earnings)}
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  From delivery fees
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-medium">Completed Orders</CardTitle>
                <CardDescription>Orders delivered today</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-blue-600">
                  {earnings.completed_orders_count}
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  {earnings.completed_orders_count === 1 ? "order" : "orders"} completed
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-medium">Incentives</CardTitle>
                <CardDescription>Bonus earnings for today</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-purple-600">
                  {formatCurrency(earnings.total_incentives)}
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  Performance bonuses
                </p>
              </CardContent>
            </Card>
          </div>
        ) : (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">No earnings data available for this date</p>
            </CardContent>
          </Card>
        )}

        {earnings && (
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Delivery Earnings:</span>
                  <span className="font-medium">{formatCurrency(earnings.total_earnings)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Incentives:</span>
                  <span className="font-medium">{formatCurrency(earnings.total_incentives)}</span>
                </div>
                <div className="flex justify-between pt-2 border-t">
                  <span className="font-semibold">Total Earnings:</span>
                  <span className="font-bold text-lg text-green-600">
                    {formatCurrency(earnings.total_earnings + earnings.total_incentives)}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default PartnerEarnings;

