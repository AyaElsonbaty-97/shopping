import { ProductI } from "@/interfaces/product";
import { Params } from "next/dist/server/request/params";
import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import StarIcon from "@/components/Icons/StarIcon";


import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import AddToCart from "@/components/AddToCart/AddToCart";
import toast from "react-hot-toast";




export default async function ProductDetails({ params }: { params: Params }) {
  let { id } = await params;
  console.log(id);
  const response = await fetch(
    `https://ecommerce.routemisr.com/api/v1/products/${id}`
  );
  const { data: product }: { data: ProductI } = await response.json();
  console.log(product);



  return (
    <>
      <Card className="grid md:grid-cols-3 items-center  container w-[80%] mx-auto mt-9">
        <div className="col-span-1 ml-4">
          <Carousel>
  <CarouselContent>
    {product.images.map((image , index)=><CarouselItem key={index}>
      <Image
            className="w-full"
            src={image}
            alt={product.title}
            width={400}
            height={400}
          /></CarouselItem>)}
   
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
</Carousel>
          
        </div>
        <div className="md:col-span-2 space-y-4 p-4 w-full">
          <CardHeader>
            <CardDescription>{product.brand.name}</CardDescription>

            <CardTitle className="text-2xl">{product.title}</CardTitle>
            <CardDescription>{product.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-3">
            <CardDescription className="bg-gray-200 rounded-xl p-1.5">{product.category.name}</CardDescription>
            <CardDescription className="bg-gray-200 rounded-xl p-1.5">{product.subcategory[0].name}</CardDescription>

            </div>
            <div className="flex flex-col gap-6  mt-3">
              <p className="flex gap-1 ">
                <StarIcon />
                <StarIcon />
                <StarIcon />
                <span className="text-xl font-semibold">{product.ratingsAverage}</span>
              </p>
              <p className="flex gap-1 ">
                 <span className="text-xl font-semibold">Remaining : {product.ratingsQuantity}</span>
              </p>
            </div>

            <div className="flex flex-col gap-6  mt-3">
              <p className="flex gap-1 ">
                
                <span className="text-xl font-semibold">Price : {product.price}</span> EGP
              </p>
              <p className=" ">
                 <span className="text-xl font-semibold">Stock : {product.quantity}</span>
              </p>
            </div>
          </CardContent>
          <AddToCart productId={product.id}/>
        </div>
      </Card>
    </>
  );
}
