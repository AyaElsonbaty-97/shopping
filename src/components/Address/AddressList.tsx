"use client";
import React, { useState, useEffect } from "react";
import { useSession, signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trash2, MapPin, Phone, User } from "lucide-react";
import { getAddresses, deleteAddress } from "@/app/actions/address";
import { AddressData, GetAddressesSuccessResponse } from "@/interfaces/address";
import toast from "react-hot-toast";

export default function AddressList() {
  const { data: session, status } = useSession();
  const [addresses, setAddresses] = useState<AddressData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState<string | null>(null);

  const fetchAddresses = async () => {
    if (status !== 'authenticated' || !session?.token) {
      setIsLoading(false);
      return;
    }

    try {
      const result = await getAddresses(session.token);
console.log(result);

      if ('status' in result && result.status === 'success') {
        setAddresses(result.data);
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
      console.error("Address fetch error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteAddress = async (addressId: string) => {
    if (!session?.token) {
      toast.error("Please login to delete an address");
      return;
    }

    setIsDeleting(addressId);

    try {
      const result = await deleteAddress(addressId, session.token);

      if ('status' in result && result.status === 'success') {
        toast.success(result.message);
        // Remove the deleted address from the list
        setAddresses(prev => prev.filter(addr => addr._id !== addressId));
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
      console.error("Address deletion error:", error);
    } finally {
      setIsDeleting(null);
    }
  };

  useEffect(() => {
    fetchAddresses();
  }, [status, session]);

  if (status === 'loading' || isLoading) {
    return (
      <Card className="w-full">
        <CardContent className="p-6">
          <div className="text-center">Loading addresses...</div>
        </CardContent>
      </Card>
    );
  }

  if (addresses.length === 0) {
    return (
      <Card className="w-full">
        <CardContent className="p-6">
          <div className="text-center text-gray-500">
            <MapPin className="mx-auto h-12 w-12 mb-4 opacity-50" />
            <p>No addresses found. Add your first address to get started.</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Your Addresses</h3>
        <Badge variant="secondary">{addresses.length} address{addresses.length !== 1 ? 'es' : ''}</Badge>
      </div>

      <div className="grid gap-4">
        {addresses.map((address) => (
          <Card key={address._id} className="relative">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-2">
                  <User className="h-4 w-4 text-gray-500" />
                  <CardTitle className="text-base">{address.name}</CardTitle>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDeleteAddress(address._id)}
                  disabled={isDeleting === address._id}
                  className="text-red-500 hover:text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-2">
                <div className="flex items-start space-x-2">
                  <MapPin className="h-4 w-4 text-gray-500 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-700">{address.details}</p>
                    <p className="text-sm text-gray-600">{address.city}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4 text-gray-500" />
                  <p className="text-sm text-gray-700">{address.phone}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
