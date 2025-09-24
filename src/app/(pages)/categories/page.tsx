
import { CategoryI } from '@/interfaces/category';
import React from 'react'
import {
  Card,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Image from 'next/image';
import Link from 'next/link';


export default async function Categories() {

const response = await fetch('https://ecommerce.routemisr.com/api/v1/categories');
  const {data:categories }:{data:CategoryI[]}= await response.json()
  console.log(categories);
  

  return  <>
    <div className="grid mb-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 px-3">
  {categories.map((category)=>
  <div key={category._id} className="pt-9  ">

    <Card className='group hover:bg-accent-foreground py-2 '>
      <Image src={category.image} className='w-full h-70' alt='' width={300} height={3000}/>
  <CardHeader className='text-center'>
    <CardTitle className='group-hover:text-white'> <Link href={`/categories/${category._id}`}>{category.name}</Link> </CardTitle>

  </CardHeader>

</Card>
  </div>

)}  

 </div>

  
  
  </>
}
