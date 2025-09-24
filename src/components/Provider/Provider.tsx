'use client'

import React, { ReactNode } from 'react'
import Navbar from "@/components/Navbar/Navbar";
import { Toaster } from "react-hot-toast";
import CartContextProvider from "@/components/Context/CartContext";
import WishlistContextProvider from "@/components/Context/WishlistContext";
import Footer from "@/components/Footer/Footer";
import { SessionProvider } from "next-auth/react";


export default function Provider({children}:{children : ReactNode}) {
  return <>
  
         <SessionProvider>
        <CartContextProvider>
          <WishlistContextProvider>
            <Navbar />
            <Toaster />
            <div className="min-h-[100vh]">
{children}
            </div>
            
            <Footer/>
          </WishlistContextProvider>
        </CartContextProvider>


        </SessionProvider>
  
  </>
}
