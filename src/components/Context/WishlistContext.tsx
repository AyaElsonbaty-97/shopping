'use client'
import { ProductI } from '@/interfaces/product';
import { wishlistResponse } from '@/interfaces/wishlist';
import React, { createContext, ReactNode, useEffect, useState } from 'react'
import { useSession } from "next-auth/react";



export const wishlistContext = createContext<{
    wishlistData :wishlistResponse |null ,
        setWishlistData :(value :wishlistResponse |null)=> void ,
        isLoading : boolean,
        setIsLoading : (value :boolean)=> void ,
       getWishlist : ()=> Promise<wishlistResponse | null> ,
}
>({
     wishlistData :null ,
        setWishlistData :()=> {} ,
        isLoading : false,
        setIsLoading : ()=> {} ,
       getWishlist : async ()=> null ,
})




export default function WishlistContextProvider({children}:{children:ReactNode}) {

const [wishlistData , setWishlistData]=useState<wishlistResponse|null>(null);
const [isLoading , setIsLoading]=useState<boolean>(true);
const { data: session, status } = useSession();

async function getWishlist(): Promise<wishlistResponse | null> {
    if (status !== 'authenticated' || !session?.token) {
        setIsLoading(false);
        return null;
    }
    try {
        const response = await fetch('http://localhost:3000/api/get-wishlist', {
            headers: {
                token: session.token,
            },
            credentials: 'include'
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data: wishlistResponse = await response.json();
        setWishlistData(data);
        console.log(data);
        return data;
    } catch (error) {
        console.error('Error fetching wishlist:', error);
        setWishlistData(null);
        return null;
    } finally {
        setIsLoading(false);
    }
}

useEffect(()=>{
    getWishlist();
},[status, session])






  return <>
  <wishlistContext.Provider value={{wishlistData, setWishlistData,isLoading ,setIsLoading, getWishlist}}>
          {children}
      </wishlistContext.Provider>
  
  
  </>
}
