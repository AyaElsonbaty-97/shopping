"use client";
import CheckOut from "@/components/CheckOut/CheckOut";
import { CartContext } from "@/components/Context/CartContext";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/Helpers/formatCurrency";
import { CartResponse } from "@/interfaces/cart";
import { LoaderIcon, Trash2 } from "lucide-react";
import Link from "next/link";
import React, { useContext, useState } from "react";
import toast from "react-hot-toast";
import { useSession } from "next-auth/react";


export default function Cart() {
  const [updateId, setUpdateId] = useState<string | null>(null);
  const [isclearing, setIsClearing] = useState<boolean>(false);

  const { cartData, isLoading,getCart , setCartData, refreshCart } = useContext(CartContext);
  const { data: session } = useSession();

  if (typeof cartData?.data.products[0]?.product == 'string' || cartData == null) {
    refreshCart();
  }

  async function removeCartItem(productId: string) {
    const response = await fetch(
      `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
      {
        method: "DELETE",

        headers: {
          token: session?.token ?? "",
        },
      }
    );
    const data: CartResponse = await response.json();
    console.log(data);
    if (data.status == "success") {
      toast.success("Product is removed");
      setCartData(data);
    }
  }

  async function updateCartItemCount(productId: string, count: number) {
    setUpdateId(productId);
    const response = await fetch(
      `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
      {
        method: "PUT",
        body: JSON.stringify({ count }),
        headers: {
          token: session?.token ?? "",
          "Content-Type": "application/json",
        },
      }
    );
    const data: CartResponse = await response.json();
    console.log(data);
    if (data.status == "success") {
      toast.success("Product is updated");
      setCartData(data);
    }
  }

  async function clearCart() {
    setIsClearing(true);
    const response = await fetch(
      "https://ecommerce.routemisr.com/api/v1/cart",
      {
        method: "DELETE",

        headers: {
          token: session?.token ?? "",
        },
      }
    );
    const data: CartResponse = await response.json();
    console.log(data);
    if (data.message == "success") {
      setCartData(null);
      
    }
    setIsClearing(false);
  }





  return (
    <>
      {isLoading ? (
        <LoaderIcon className="mx-auto mt-60 text-blue-500 " />
      ) : cartData?.numOfCartItems! > 0 ? (
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold tracking-tight">Shopping cart</h1>
          <p className="text-muted-foreground mt-1">1 item in your cart</p>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-start mt-6">
            <div className="lg:col-span-2 space-y-4">
              {cartData?.data.products.map((item) => (
                <div
                  key={item._id}
                  className="flex gap-4 rounded-xl border p-4 shadow-sm bg-card"
                >
                  <img
                    src={item.product.imageCover}
                    alt={item.product.title}
                    className="w-24 h-24 rounded-lg object-cover md:w-28 md:h-28"
                  />

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="font-semibold text-base md:text-lg line-clamp-2">
                          {item.product.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          {item.product.brand.name} .{" "}
                          {item.product.category.name}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="font-semibold">
                          {formatCurrency(item.price)}
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            updateCartItemCount(item.product.id, item.count - 1)
                          }
                          aria-label="decrease"
                          className="size-8 rounded-lg border hover:bg-accent"
                        >
                          -
                        </button>
                        <span className="w-6 text-center font-medium">
                          {item.count}
                        </span>
                        <button
                          onClick={() =>
                            updateCartItemCount(item.product.id, item.count + 1)
                          }
                          aria-label="increase"
                          className="size-8 rounded-lg border hover:bg-accent"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => removeCartItem(item.product.id)}
                        aria-label="remove"
                        className="text-destructive hover:underline text-sm"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-1 sticky top-18">
              <div className="rounded-xl border p-5 shadow-sm">
                <h2 className="text-lg font-semibold">Order summary</h2>
                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      Subtotal({cartData?.numOfCartItems} items)
                    </span>
                    <span className="font-semibold">
                     
                      {cartData?.data.totalCartPrice
                        ? formatCurrency(cartData.data.totalCartPrice)
                        : "EGP 0.00"}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      Shipping
                    </span>
                    <span className="text-rose-500 font-medium">Free</span>
                  </div>
                </div>
                <div className="my-4 border-t">
                  <div className="flex items-center justify-between">
                    <span className="text-base font-semibold">Total</span>
                    <span className="text-base font-bold">
                      {cartData?.data.totalCartPrice
                        ? formatCurrency(cartData.data.totalCartPrice)
                        : "EGP 0.00"}
                    </span>
                  </div>
                <CheckOut cartId={cartData?.cartId!}/>
                  <button className="w-full mt-3 h-11 rounded-xl border hover:bg-accent">
                    Continue shopping
                  </button>
                </div>
              </div>
              <Button
                onClick={clearCart}
                className=" mt-5 text-destructive hover:text-destructive flex ms-auto cursor-pointer "
                variant={"outline"}
              >
                <Trash2 /> Clear cart
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div className=" flex flex-col justify-center items-center">
          
          <h2 className="  mb-9 mt-25  text-2xl">No products in cart</h2>
          <Link className="" href={"/products"}>
            <Button>Start shopping</Button>
          </Link>
        </div>
      )}
    </>
  );
}
