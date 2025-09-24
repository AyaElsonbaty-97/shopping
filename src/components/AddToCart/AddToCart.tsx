"use client";

import React, { useContext, useState, useEffect } from "react";
import { CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { HeartIcon, Loader2, ShoppingCartIcon } from "lucide-react";
import toast from "react-hot-toast";
import { CartContext } from "../Context/CartContext";
import { wishlistContext } from "../Context/WishlistContext";
import { useSession } from "next-auth/react";
import { signOut } from "next-auth/react";

export default function AddToCart({ productId }: { productId: string }) {
  const [isLoading, setIsLoading] = useState(false);
  const [iconColor, setIconColor] = useState(false);
  const [wishlistLoading, setWishlistLoading] = useState(false);
  const { getCart, refreshCart } = useContext(CartContext);
  const { wishlistData, getWishlist } = useContext(wishlistContext);
  const { data: session, status } = useSession();

  useEffect(() => {
    if (wishlistData && wishlistData.data.some((item) => item._id === productId)) {
      setIconColor(true);
    } else {
      setIconColor(false);
    }
  }, [wishlistData, productId]);

  async function addProductToCart() {
    if (status !== 'authenticated' || !session?.token) {
      toast.error("Please log in to add items to cart");
      return;
    }
    setIsLoading(true);
    const response = await fetch("/api/add-to-cart", {
      method: "POST",
      body: JSON.stringify({ productId }),
      headers: {
        token: session.token,
        "Content-Type": "application/json",
      },
    });
    const data = await response.json();
    refreshCart();
    data.status === "success" && toast.success(data.message);
    setIsLoading(false);
    console.log(data);
  }

  async function toggleWishlist() {
    if (status !== 'authenticated' || !session?.token) {
      toast.error("Please log in to manage wishlist");
      return;
    }
    setWishlistLoading(true);
    const method = iconColor ? "DELETE" : "POST";
    const url = iconColor ? `/api/remove-from-wishlist?productId=${productId}` : "/api/add-to-wishlist";
    const body = iconColor ? undefined : JSON.stringify({ productId });
    const response = await fetch(url, {
      method,
      body,
      headers: {
        token: session.token,
        "Content-Type": "application/json",
      },
    });
    if (!response.ok) {
      toast.error("Failed to update wishlist");
      setWishlistLoading(false);
      return;
    }
    const data = await response.json();
    if (data.status === "success") {
      const newWishlist = await getWishlist();
      if (newWishlist) {
        const isInWishlist = newWishlist.data.some(item => item._id === productId);
        if (iconColor) { // was in wishlist, trying to remove
          if (!isInWishlist) {
            toast.success("Product removed from Wishlist");
            setIconColor(false);
          } else {
            toast.error("Failed to remove from wishlist");
          }
        } else { // was not in wishlist, trying to add
          if (isInWishlist) {
            toast.success("Product added to Wishlist");
            setIconColor(true);
          } else {
            toast.error("Failed to add to wishlist");
          }
        }
      } else {
        toast.error("Failed to update wishlist");
      }
    } else {
      toast.error("Failed to update wishlist");
    }
    setWishlistLoading(false);
  }

  return (
    <>
      <CardFooter className="gap-1">
        <Button onClick={addProductToCart} className="grow px-8 cursor-pointer">
          {isLoading ? <Loader2 className="animate-spin" /> : <ShoppingCartIcon />} Add to cart
        </Button>
        <button onClick={toggleWishlist} disabled={wishlistLoading}>
          {wishlistLoading ? (
            <Loader2 className="animate-spin" />
          ) : iconColor ? (
            <HeartIcon className="text-red-600 fill-red-600" />
          ) : (
            <HeartIcon />
          )}
        </button>
      </CardFooter>
    </>
  );
}
