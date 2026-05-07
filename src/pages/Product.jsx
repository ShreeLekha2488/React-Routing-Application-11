import React, { useEffect, useState } from 'react'
import axios from 'axios';
import ProductCard from '../components/ProductCard';


function Product() {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("https://fakestoreapi.com/products")
      .then(response => setProducts(response.data))
      .catch(err => console.log(err))
  }, []);



  return (
    <>
      <h1 className='text-center mt-3 font-semibold text-2xl text-gray-600 mb-3'>View All Products</h1>
      <div className='grid sm:grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 p-2'>

        {
          products.map((data) => (
            <ProductCard key={data.id} product={data} />
          ))
        }
      </div>
    </>
  )
}

export default Product