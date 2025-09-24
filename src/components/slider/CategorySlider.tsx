import { getCategories } from '@/app/actions/category';
import CategorySliderComp  from './CategorySliderCom'
import React from 'react'

export default async function CategorySlider() {

  const response= await  getCategories();
  console.log(response?.data);
  
  return <>
  <CategorySliderComp category={response?.data}/>
  
  </>
}