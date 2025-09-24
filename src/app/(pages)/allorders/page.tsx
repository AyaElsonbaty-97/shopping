'use client'
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Image from 'next/image';
import Link from 'next/link';
import { useContext, useEffect, useState } from "react";
import { CartContext } from "@/components/Context/CartContext";
import { Order } from "@/interfaces";
import { Loader2, Package, CreditCard, Truck, RefreshCw } from "lucide-react";

export default function AllOrders() {
  const { isLoading } = useContext(CartContext);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function getOrders() {
    try {
      setLoading(true);
      setError(null);

      const userId = localStorage.getItem("userId");
      if (!userId) {
        setError("User not authenticated. Please log in to view orders.");
        setLoading(false);
        return;
      }

      const response = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/user/${userId}`);

      if (!response.ok) {
        throw new Error(`Failed to fetch orders: ${response.statusText}`);
      }

      const data = await response.json();
      console.log(data);

     
      if (Array.isArray(data)) {
        setOrders(data);
      } else if (data.orders && Array.isArray(data.orders)) {
        setOrders(data.orders);
      } else {
        setOrders([]);
      }
    } catch (error) {
      console.error('Error fetching orders:', error);
      setError(error instanceof Error ? error.message : 'Failed to fetch orders. Please try again.');
      setOrders([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!isLoading) {
      getOrders();
    }
  }, [isLoading]);

  const handleRetry = () => {
    getOrders();
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] px-3">
        <Loader2 className="h-8 w-8 animate-spin text-gray-600 mb-4" />
        <p className="text-gray-600">Loading your orders...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] px-3 max-w-md mx-auto">
        <Package className="h-16 w-16 text-gray-400 mb-4" />
        <h2 className="text-xl font-semibold text-gray-900 mb-2">Unable to Load Orders</h2>
        <p className="text-gray-600 text-center mb-6">{error}</p>
        <Button onClick={handleRetry} className="flex items-center gap-2">
          <RefreshCw className="h-4 w-4" />
          Try Again
        </Button>
      </div>
    );
  }

  if (!orders || orders.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] px-3 max-w-md mx-auto">
        <Package className="h-16 w-16 text-gray-400 mb-4" />
        <h2 className="text-xl font-semibold text-gray-900 mb-2">No Orders Yet</h2>
        <p className="text-gray-600 text-center mb-6">
          You haven't placed any orders yet. Start shopping to see your orders here.
        </p>
        <Link href="/products">
          <Button>Browse Products</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-3 py-8 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Orders</h1>
        <p className="text-gray-600">Track and manage all your orders</p>
      </div>

      <div className="space-y-6">
        {orders.map((order: Order) => (
          <Card key={order.id} className="shadow-md hover:shadow-lg transition-shadow">
            <CardHeader className="pb-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <CardTitle className="text-lg mb-2">Order #{order.id}</CardTitle>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Truck className="h-4 w-4" />
                      <span>Delivered: <Badge variant={order.isDelivered ? "default" : "secondary"}>{order.isDelivered ? 'Yes' : 'No'}</Badge></span>
                    </div>
                    <div className="flex items-center gap-1">
                      <CreditCard className="h-4 w-4" />
                      <span>Paid: <Badge variant={order.isPaid ? "default" : "destructive"}>{order.isPaid ? 'Yes' : 'No'}</Badge></span>
                    </div>
                    <div>
                      <span className="font-medium">Payment: {order.paymentMethodType}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900">
                    ${order.totalOrderPrice.toFixed(2)}
                  </div>
                  <div className="text-sm text-gray-500">Total Amount</div>
                </div>
              </div>
            </CardHeader>

            <CardContent className="pt-0">
              <div className="border-t pt-4">
                <h4 className="font-medium text-gray-900 mb-4">Order Items</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {order.cartItems.map((item) => (
                    <div key={item._id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="aspect-square relative mb-3 overflow-hidden rounded-md bg-gray-100">
                        <Image
                          src={item.product.imageCover}
                          alt={item.product.title}
                          fill
                          className="object-cover hover:scale-105 transition-transform"
                        />
                      </div>
                      <h5 className="font-medium text-sm mb-2 line-clamp-2">
                        <Link
                          href={`/products/${item.product._id}`}
                          className="hover:text-blue-600 transition-colors"
                        >
                          {item.product.title}
                        </Link>
                      </h5>
                      <div className="space-y-1 text-sm text-gray-600">
                        <p>Quantity: <span className="font-medium">{item.count}</span></p>
                        <p>Price: <span className="font-medium">${item.price.toFixed(2)}</span></p>
                        <p>Brand: <span className="font-medium">{item.product.brand.name}</span></p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
