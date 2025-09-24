"use client";
import React, { useContext } from "react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@/components/ui/navigation-menu";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Loader2, ShoppingCartIcon, User2Icon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CartContext } from "../Context/CartContext";
import { signOut, useSession } from "next-auth/react";

export default function Navbar() {
  const { isLoading, cartData } = useContext(CartContext);

  const session = useSession();
  console.log(session);

  return (
    <>
      <nav className="bg-gray-50 shadow py-3 text-2xl font-semibold sticky top-0 z-50">
        <div className="container mx-auto">
          <div className="flex items-center justify-between">
            <h1 className=" pl-5">
              <Link href="/">
                {" "}
                <span className="text-white bg-black p-[.25] rounded-md pl-2 pr-2">
                  T
                </span>
                rendWave{" "}
              </Link>
            </h1>
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link href="/products">Products</Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link href="/categories">categories</Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link href="/brands">brands</Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            <div className="flex items-center">
              {session.status == "authenticated" && (
                <h1 className="text-sm me-2">{session.data?.user.name}</h1>
              )}
              <DropdownMenu>
                <DropdownMenuTrigger>
                  <User2Icon />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {session.status == "authenticated" ? (
                    <>
                      <Link href="/profile">
                        <DropdownMenuItem>Profile</DropdownMenuItem>
                      </Link>
                      <Link href="/addresses">
                        <DropdownMenuItem>My Addresses</DropdownMenuItem>
                      </Link>
                      <Link href="/wishlist">
                        <DropdownMenuItem>Wishlist</DropdownMenuItem>
                      </Link>
                      <DropdownMenuItem onClick={()=>signOut({
                        callbackUrl:'/'
                      })}>log out</DropdownMenuItem>
                    </>
                  ) : (
                    <>
                      <Link href="/login">
                        <DropdownMenuItem>Login</DropdownMenuItem>
                      </Link>

                      <Link href="/register">
                        <DropdownMenuItem>Register</DropdownMenuItem>
                      </Link>
                    </>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>

              {session.status == "authenticated" && (
                <Link href="/cart" className=" p-3 relative">
                  {isLoading ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    <>
                      <ShoppingCartIcon />
                      <Badge className="size-4 rounded-full py-1.5 px-1   absolute top-2 end-1">
                        <span className="">{cartData?.numOfCartItems}</span>
                      </Badge>
                    </>
                  )}
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
