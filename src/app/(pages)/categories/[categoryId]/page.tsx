import { CategoryI } from '@/interfaces/category';
import { Params } from 'next/dist/server/request/params'
import React from 'react'
import Products from '../../products/page';

export default async function CategoryDetails({params}:{params:Params}) {

const {categoryId} = await params
console.log(categoryId);
const response = await fetch(`https://ecommerce.routemisr.com/api/v1/categories/${categoryId}`)
const {data }:{data:CategoryI}= await response.json()
console.log(data);
  return <>
  
 <Products categoryId={data._id}/>
  
  </>
}
