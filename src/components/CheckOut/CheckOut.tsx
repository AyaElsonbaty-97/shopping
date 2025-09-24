import React, { useRef, useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent } from "@/components/ui/card";
import { useRouter } from 'next/navigation';
import { useSession } from "next-auth/react";
import { getAddresses, addAddress } from "@/app/actions/address";
import { AddressData, AddAddressRequest } from "@/interfaces/address";
import { MapPin, Phone, User, Plus } from "lucide-react";
import toast from "react-hot-toast";


export default function CheckOut({cartId}:{cartId : string}) {
  const router = useRouter();
  const { data: session } = useSession();

  // State for address management
  const [addresses, setAddresses] = useState<AddressData[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<string>("");
  const [showNewAddressForm, setShowNewAddressForm] = useState(false);
  const [isLoadingAddresses, setIsLoadingAddresses] = useState(true);
  const [isAddingAddress, setIsAddingAddress] = useState(false);

  // Form refs for new address
  let nameInput = useRef<HTMLInputElement | null>(null);
  let detailsInput = useRef<HTMLInputElement | null>(null);
  let cityInput = useRef<HTMLInputElement | null>(null);
  let phoneInput = useRef<HTMLInputElement | null>(null);

  // Get selected address data for checkout
  const selectedAddress = addresses.find(addr => addr._id === selectedAddressId);

  const shippingAddress = selectedAddress ? {
    details: selectedAddress.details,
    city: selectedAddress.city,
    phone: selectedAddress.phone
  } : {
    details: detailsInput.current?.value,
    city: cityInput.current?.value,
    phone: phoneInput.current?.value
  };

 async function checkOutSession() {
    


    const response = await fetch(
      `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=http://localhost:3000`,
      {
        method: "POST",
        body: JSON.stringify({shippingAddress}),
        headers: {
          token: session?.token ?? "",
        "Content-Type": "application/json",
          },
      }
    );
    const data = await response.json();
    console.log(data);
    if (data.status == "success") {
      location.href =data.session.url
      
    }
   
  }

async function cashOrder() {

  const response = await fetch(
      `https://ecommerce.routemisr.com/api/v1/orders/${cartId}`,
      {
        method: "POST",
        body: JSON.stringify({shippingAddress}),
        headers: {
          token: session?.token ?? "",
        "Content-Type": "application/json",
          },
      }
    );
    const data = await response.json();
    console.log(data);
    if (data.status == "success") {
      router.push('/allorders')

    }

}

  // Fetch addresses from API
  const fetchAddresses = async () => {
    if (!session?.token) {
      setIsLoadingAddresses(false);
      return;
    }

    try {
      const result = await getAddresses(session.token);

      if ('status' in result && result.status === 'success') {
        setAddresses(result.data);
        // Auto-select first address if available
        if (result.data.length > 0 && !selectedAddressId) {
          setSelectedAddressId(result.data[0]._id);
        }
      } else if ('statusMsg' in result && result.statusMsg === 'fail') {
        if (result.message.includes("Expired Token")) {
          toast.error("Session expired. Please login again.");
        } else {
          toast.error(result.message);
        }
      }
    } catch (error) {
      toast.error("An unexpected error occurred while fetching addresses");
      console.error("Address fetch error:", error);
    } finally {
      setIsLoadingAddresses(false);
    }
  };

  // Handle new address submission
  const handleAddNewAddress = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!session?.token) {
      toast.error("Please login to add an address");
      return;
    }

    setIsAddingAddress(true);

    const newAddressData: AddAddressRequest = {
      name: nameInput.current?.value || "",
      details: detailsInput.current?.value || "",
      phone: phoneInput.current?.value || "",
      city: cityInput.current?.value || ""
    };

    try {
      const result = await addAddress(newAddressData, session.token);

      if ('status' in result && result.status === 'success') {
        toast.success("Address added successfully!");
        // Refresh addresses list
        await fetchAddresses();
        // Reset form
        if (nameInput.current) nameInput.current.value = "";
        if (detailsInput.current) detailsInput.current.value = "";
        if (phoneInput.current) phoneInput.current.value = "";
        if (cityInput.current) cityInput.current.value = "";
        // Hide form and select the new address
        setShowNewAddressForm(false);
      } else if ('statusMsg' in result && result.statusMsg === 'fail') {
        if (result.message.includes("Expired Token")) {
          toast.error("Session expired. Please login again.");
        } else {
          toast.error(result.message);
        }
      }
    } catch (error) {
      toast.error("An unexpected error occurred while adding address");
      console.error("Address submission error:", error);
    } finally {
      setIsAddingAddress(false);
    }
  };

  // Load addresses on component mount
  useEffect(() => {
    fetchAddresses();
  }, [session]);



  return (
    <>
     

      <Dialog>
        <form>
          <DialogTrigger asChild>
            <Button className="w-full mt-3">  Proceed to checkout</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px] max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Choose Shipping Address</DialogTitle>
              <DialogDescription>
                Select an existing address or add a new one for your order
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              {/* Existing Addresses Section */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-medium">Your Addresses</h3>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowNewAddressForm(!showNewAddressForm)}
                    className="flex items-center gap-2"
                  >
                    <Plus className="h-4 w-4" />
                    Add New
                  </Button>
                </div>

                {isLoadingAddresses ? (
                  <div className="text-center py-4 text-gray-500">
                    Loading addresses...
                  </div>
                ) : addresses.length === 0 ? (
                  <Card className="p-4 text-center text-gray-500">
                    <MapPin className="mx-auto h-8 w-8 mb-2 opacity-50" />
                    <p>No addresses found. Add your first address to continue.</p>
                  </Card>
                ) : (
                  <RadioGroup
                    value={selectedAddressId}
                    onValueChange={setSelectedAddressId}
                    className="space-y-2"
                  >
                    {addresses.map((address) => (
                      <div key={address._id}>
                        <label
                          htmlFor={address._id}
                          className="flex items-start space-x-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50"
                        >
                          <RadioGroupItem
                            value={address._id}
                            id={address._id}
                            className="mt-1"
                          />
                          <Card className="flex-1 border-0 shadow-none">
                            <CardContent className="p-0">
                              <div className="space-y-1">
                                <div className="flex items-center space-x-2">
                                  <User className="h-4 w-4 text-gray-500" />
                                  <span className="font-medium text-sm">{address.name}</span>
                                </div>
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
                        </label>
                      </div>
                    ))}
                  </RadioGroup>
                )}
              </div>

              {/* New Address Form Section */}
              {showNewAddressForm && (
                <div className="border-t pt-4">
                  <h3 className="text-sm font-medium mb-3">Add New Address</h3>
                  <form onSubmit={handleAddNewAddress} className="space-y-3">
                    <div>
                      <Label htmlFor="new-name">Full Name</Label>
                      <Input
                        ref={nameInput}
                        id="new-name"
                        name="name"
                        required
                        placeholder="Enter your full name"
                      />
                    </div>

                    <div>
                      <Label htmlFor="new-details">Address Details</Label>
                      <Input
                        ref={detailsInput}
                        id="new-details"
                        name="details"
                        required
                        placeholder="Street address, building, apartment"
                      />
                    </div>

                    <div>
                      <Label htmlFor="new-city">City</Label>
                      <Input
                        ref={cityInput}
                        id="new-city"
                        name="city"
                        required
                        placeholder="Enter your city"
                      />
                    </div>

                    <div>
                      <Label htmlFor="new-phone">Phone Number</Label>
                      <Input
                        ref={phoneInput}
                        id="new-phone"
                        name="phone"
                        type="tel"
                        required
                        placeholder="Enter your phone number"
                      />
                    </div>

                    <div className="flex gap-2">
                      <Button
                        type="submit"
                        disabled={isAddingAddress}
                        className="flex-1"
                      >
                        {isAddingAddress ? "Adding..." : "Add Address"}
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setShowNewAddressForm(false)}
                      >
                        Cancel
                      </Button>
                    </div>
                  </form>
                </div>
              )}
            </div>

            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button
                onClick={cashOrder}
                className="cursor-pointer"
                disabled={!selectedAddress && !showNewAddressForm}
              >
                Cash
              </Button>
              <Button
                onClick={checkOutSession}
                className="cursor-pointer"
                disabled={!selectedAddress && !showNewAddressForm}
              >
                Visa
              </Button>
            </DialogFooter>
          </DialogContent>
        </form>
      </Dialog>
    </>
  );
}
