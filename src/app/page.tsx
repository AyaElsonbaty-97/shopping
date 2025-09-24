
"use client";

import { useState, useEffect } from "react";
import { ProductI } from "@/interfaces/product";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Star, Truck, RefreshCw } from "lucide-react";

export default function Home() {
  const [products, setProducts] = useState<ProductI[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        const productsResponse = await fetch('https://ecommerce.routemisr.com/api/v1/products');
        const productsData = await productsResponse.json();
        setProducts(productsData.data.slice(0, 8)); 

        
        const categoriesResponse = await fetch('https://ecommerce.routemisr.com/api/v1/categories');
        const categoriesData = await categoriesResponse.json();
        setCategories(categoriesData.data.slice(0, 4)); 
      } catch (err) {
        setError('Failed to load data');
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading amazing products...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <p className="text-red-600 text-xl">{error}</p>
          <p className="text-gray-600 mt-2">Please try refreshing the page</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      
      <section className="bg-gradient-to-r from-gray-950 to-gray-800 text-white">
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-6">
                Discover Amazing Products
              </h1>
              <p className="text-xl mb-8 text-blue-100">
                Shop the latest trends and find everything you need in one place.
                Quality products, great prices, and fast delivery.
              </p>
              <div className="flex gap-4">
                <Button size="lg" className="bg-white text-black hover:bg-gray-100">
                  Shop Now
                </Button>
                <Button size="lg" variant="outline" className="border-white text-black hover:bg-white">
                  Learn More
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/20 rounded-lg p-4 text-center">
                    <ShoppingBag className="w-8 h-8 mx-auto mb-2" />
                    <p className="font-semibold">10K+ Products</p>
                  </div>
                  <div className="bg-white/20 rounded-lg p-4 text-center">
                    <Star className="w-8 h-8 mx-auto mb-2" />
                    <p className="font-semibold">4.9 Rating</p>
                  </div>
                  <div className="bg-white/20 rounded-lg p-4 text-center">
                    <Truck className="w-8 h-8 mx-auto mb-2" />
                    <p className="font-semibold">Free Shipping</p>
                  </div>
                  <div className="bg-white/20 rounded-lg p-4 text-center">
                    <RefreshCw className="w-8 h-8 mx-auto mb-2" />
                    <p className="font-semibold">Easy Returns</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

   

      
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Shop by Category</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore our wide range of categories to find exactly what you're looking for
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Card key={category._id} className="group hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="p-0">
                  <div className="relative h-48 overflow-hidden rounded-t-lg">
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <CardTitle className="text-lg mb-2">{category.name}</CardTitle>
                  <CardDescription>
                    Discover amazing products in this category
                  </CardDescription>
                  <Button variant="outline" className="w-full mt-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    Explore Category
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

     
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Popular Products</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Check out our most popular products loved by thousands of customers
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.slice(0, 8).map((product) => (
              <Card key={product.id} className="group hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="p-0">
                  <div className="relative h-48 overflow-hidden rounded-t-lg">
                    <Image
                      src={product.imageCover}
                      alt={product.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </CardHeader>
                <CardContent className="p-4">
                  <CardTitle className="text-sm mb-2 line-clamp-2">
                    <Link href={`/products/${product._id}`} className="hover:text-blue-600">
                      {product.title.split(' ').slice(0, 3).join(' ')}
                    </Link>
                  </CardTitle>
                  <CardDescription className="text-xs mb-2">
                    {product.category.name}
                  </CardDescription>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm">{product.ratingsAverage}</span>
                    </div>
                    <span className="font-bold text-blue-600">{product.price} EGP</span>
                  </div>
                  <Button size="sm" className="w-full">
                    Add to Cart
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button size="lg" variant="outline">
              View All Products
            </Button>
          </div>
        </div>
      </section>

     
     
    </div>
  );
}
