"use client";
import React, { useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { addAddress } from "@/app/actions/address";
import { AddAddressRequest } from "@/interfaces/address";
import toast from "react-hot-toast";

export default function AddressForm() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<AddAddressRequest>({
    name: "",
    details: "",
    phone: "",
    city: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (status !== 'authenticated' || !session?.token) {
      toast.error("Please login to add an address");
      router.push("/login");
      return;
    }

    setIsLoading(true);

    try {
      const result = await addAddress(formData, session.token);

      if ('status' in result && result.status === 'success') {
        toast.success(result.message);
        
        setFormData({
          name: "",
          details: "",
          phone: "",
          city: ""
        });
      } else if ('statusMsg' in result && result.statusMsg === 'fail') {
        if (result.message.includes("Expired Token")) {
          toast.error("Session expired. Please login again.");
          await signOut({ callbackUrl: '/login' });
        } else {
          toast.error(result.message);
        }
      }
    } catch (error) {
      toast.error("An unexpected error occurred");
      console.error("Address submission error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  if (status === 'loading') {
    return (
      <Card className="w-full max-w-md mx-auto">
        <CardContent className="p-6">
          <div className="text-center">Loading...</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Add New Address</CardTitle>
        <CardDescription>
          Enter your address details below
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleInputChange}
              required
              placeholder="Enter your full name"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="details">Address Details</Label>
            <Input
              id="details"
              name="details"
              type="text"
              value={formData.details}
              onChange={handleInputChange}
              required
              placeholder="Street address, building, apartment"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleInputChange}
              required
              placeholder="Enter your phone number"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="city">City</Label>
            <Input
              id="city"
              name="city"
              type="text"
              value={formData.city}
              onChange={handleInputChange}
              required
              placeholder="Enter your city"
            />
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={isLoading}
          >
            {isLoading ? "Adding Address..." : "Add Address"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
