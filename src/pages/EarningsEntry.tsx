import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const EarningsEntry: React.FC = () => {
  const navigate = useNavigate();
  const [partnerId, setPartnerId] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (partnerId.trim()) {
      navigate(`/partner/${partnerId}/earnings`);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>View Earnings</CardTitle>
          <CardDescription>Enter your partner ID to view your earnings</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="partnerId">Partner ID</Label>
              <Input
                id="partnerId"
                type="text"
                value={partnerId}
                onChange={(e) => setPartnerId(e.target.value)}
                placeholder="Enter your partner ID"
                required
              />
            </div>
            <Button type="submit" className="w-full">
              View Earnings
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default EarningsEntry;

