'use client'

import { CartResponse } from "@/interfaces/cart";
import { createContext, ReactNode, useEffect, useState } from "react";
import { useSession } from "next-auth/react";

export const CartContext = createContext<{
    cartData :CartResponse |null ,
    setCartData :(value :CartResponse |null)=> void ,
    isLoading : boolean,
    setIsLoading : (value :boolean)=> void ,
    getCart : ()=> void ,
    refreshCart: () => void,

}>({
     cartData :null ,
    setCartData :()=> {} ,
    isLoading : false,
    setIsLoading :()=> {} ,
    getCart : ()=> {} ,
    refreshCart: () => {},

});

export default function CartContextProvider({children}:{children:ReactNode}){

const [cartData , setCartData]=useState<CartResponse|null>(null);
const [isLoading , setIsLoading]=useState<boolean>(true);
const [userId , setUserId]=useState<string>("");
const [refreshKey, setRefreshKey] = useState<number>(0);
const { data: session, status } = useSession();


async function getCart() {
    if (status !== 'authenticated' || !session?.token) {
        setIsLoading(false);
        return;
    }
    try {
        const response = await fetch('http://localhost:3000/api/get-cart', {
            headers: {
                token: session.token,
            },
            credentials: 'include'
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data: CartResponse = await response.json();
        setCartData(data);
        if (data?.data.cartOwner && typeof window !== 'undefined') {
            localStorage.setItem('userId' ,data?.data.cartOwner )
        }

        console.log(data);
    } catch (error) {
        console.error('Error fetching cart:', error);
        setCartData(null);
    } finally {
        setIsLoading(false);
    }
}

const refreshCart = () => {
    setRefreshKey(prev => prev + 1);
};

useEffect(()=>{
    getCart();
},[status, session])

useEffect(() => {
    if (refreshKey > 0) {
        getCart();
    }
}, [refreshKey])

    return <CartContext.Provider value={{cartData , setCartData,isLoading , setIsLoading , getCart, refreshCart }}>
        {children}
    </CartContext.Provider>
}
