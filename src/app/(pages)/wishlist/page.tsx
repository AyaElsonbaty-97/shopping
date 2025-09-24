"use client";
import React, { useContext } from "react";
import Image from "next/image";
import Link from "next/link";
import StarIcon from "@/components/Icons/StarIcon";
import AddToCart from "@/components/AddToCart/AddToCart";
import { ProductI } from "@/interfaces/product";
import { formatCurrency } from "@/Helpers/formatCurrency";
import { wishlistContext } from "@/components/Context/WishlistContext";
import { LoaderIcon } from "lucide-react";
import toast from "react-hot-toast";
import { useSession } from "next-auth/react";

export default function WishList({
  searchParams,
}: {
  searchParams: { productId?: string };
}) {
 

  const { wishlistData, isLoading, setWishlistData , getWishlist } =
    useContext(wishlistContext);
  const { data: session, status } = useSession();

  console.log(wishlistData?.data);

 async function removeProductFromWishlist(productId: string) {
    if (status !== 'authenticated' || !session?.token) {
      toast.error("Please log in to manage wishlist");
      return;
    }
    try {
      const response = await fetch(`/api/remove-from-wishlist?productId=${productId}`, {
        method: 'DELETE',
      });
      const data = await response.json();
      if (data.status === 'success') {
        await getWishlist();
        toast.success('Product removed from Wishlist');
      } else {
        toast.error('Failed to remove product from Wishlist');
      }
    } catch (error) {
      console.error('Error removing product from wishlist:', error);
      toast.error('An error occurred while removing the product');
    }
  }

  return (
    <>
      

      {isLoading ? (
        <LoaderIcon className="mx-auto mt-60 text-blue-500 " />
      ) : (
        <div className="container mx-auto w-[80%] px-4 py-6">
          <h1 className="text-3xl font-bold tracking-tight">Wishlist </h1>
          

          <div className=" flex mt-6">
            <div className="w-full flex flex-col gap-4">
              {wishlistData?.data.map((item) => (
                <div
                  key={item._id}
                  className="flex gap-4 rounded-xl border p-4 shadow-sm bg-card"
                >
                  <img
                    src={item.imageCover}
                    alt={item.title}
                    className="w-24 h-24 rounded-lg object-cover md:w-28 md:h-28"
                  />

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="font-semibold text-base md:text-lg line-clamp-2">
                          {item.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          {item.brand?.name} . {item.category?.name}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="font-semibold">
                          {formatCurrency(item.price)}
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <button
                      onClick={() => removeProductFromWishlist(item._id)}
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
          </div>
        </div>
      )}
    </>
  );
}
