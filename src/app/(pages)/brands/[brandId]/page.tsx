import { Params } from 'next/dist/server/request/params';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Image from 'next/image';
import Link from 'next/link';
import React from 'react'
import { CategoryI } from '@/interfaces/category';
import Products from '../../products/page';

export default async function BrandDetails({params}:{params:Params}) {
 const {brandId} = await params ;
 console.log(brandId);
 const response = await fetch(`https://ecommerce.routemisr.com/api/v1/brands/${brandId}`)
const{ data }:{data:CategoryI} = await response.json()
console.log(data);

  return <>

    {/* Products for this brand */}
    <Products brandId={data._id} />
  </>
}
