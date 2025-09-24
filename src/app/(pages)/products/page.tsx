import { ProductI } from '@/interfaces/product';
import React from 'react'

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { HeartIcon, ShoppingCartIcon } from 'lucide-react';
import Link from 'next/link';
import StarIcon from '@/components/Icons/StarIcon';
import AddToCart from '@/components/AddToCart/AddToCart';



interface ProductsProps {
  brandId?: string;
  categoryId?: string;
}

export default async function Products({ brandId, categoryId }: ProductsProps) {
  let url = 'https://ecommerce.routemisr.com/api/v1/products';
  if (brandId) {
    url += `?brand=${brandId}`;
  }
  if (categoryId) {
    url += brandId ? `&category=${categoryId}` : `?category=${categoryId}`;
  }

  const response = await fetch(url);
  const { data: products }: { data: ProductI[] } = await response.json();
  console.log(products);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 px-3">
        {products.map((product) => (
          <div key={product.id} className="pt-9 ">
            <Card className=" py-2">
              <Image src={product.imageCover} className="w-full" alt="" width={300} height={3000} />
              <CardHeader>
                <CardTitle>
                  <Link href={`/products/${product._id}`}>{product.title.split(' ', 2).join(' ')}</Link>
                </CardTitle>
                <CardDescription>{product.category.name}</CardDescription>
                <CardAction>{product.brand.name}</CardAction>
              </CardHeader>
              <CardContent className="flex justify-between">
                <div className="flex gap-1">
                  <StarIcon />
                  <p>{product.ratingsAverage}</p>
                </div>
                <div className="">
                  <p className="pt-2">
                    Price : <span className="text-font-bold"> {product.price} EGP</span>
                  </p>
                </div>
              </CardContent>
              <AddToCart productId={product.id} />
            </Card>
          </div>
        ))}
      </div>
    </>
  );
}
