import { CategoryI } from '@/interfaces/category';
import React from 'react'
import {
  Card,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Image from 'next/image';
import Link from 'next/link';

export default async function Brand() {

 

  const response = await fetch('https://ecommerce.routemisr.com/api/v1/brands');
  const {data:brands }:{data:CategoryI[]}= await response.json()
  console.log(brands);
  
  

  return <>
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 px-3">
  {brands.map((brand)=>
  <div key={brand._id} className="pt-9 ">

    <Card className='group hover:bg-accent-foreground py-2'>
      <Image src={brand.image} className='w-full' alt='' width={300} height={3000}/>
  <CardHeader className='text-center'>
    <CardTitle className='group-hover:text-white'> <Link href={`/brands/${brand._id}`}>{brand.name}</Link> </CardTitle>

  </CardHeader>

</Card>
  </div>

)}  

 </div>
  
  
  </>
}
