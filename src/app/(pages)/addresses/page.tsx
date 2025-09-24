import { AddressForm, AddressList } from "@/components/Address";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Addresses | TrendWave",
  description: "Manage your delivery addresses",
};

export default function AddressesPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">My Addresses</h1>
        <p className="text-gray-600 mb-8">
          Add and manage your delivery addresses for faster checkout.
        </p>

        <div className="grid lg:grid-cols-2 gap-8">
          <div>
            <h2 className="text-xl font-semibold mb-4">Add New Address</h2>
            <AddressForm />
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-4">Your Addresses</h2>
            <AddressList />
          </div>
        </div>
      </div>
    </div>
  );
}
