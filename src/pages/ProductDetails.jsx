import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';
import { useParams } from 'react-router-dom'
import axios from 'axios';


function ProductDetails() {

    const { id } = useParams();
    const [product, setProduct] = useState(null)

    useEffect(() => {
        axios
            .get(`https://fakestoreapi.com/products/${id}`)
            .then((response) => setProduct(response.data))
            .catch((err) => console.log(err));

    }, [id]);

    if (!product) {
        return (
            <div className="flex justify-center items-center h-screen">
                <div className="w-10 h-10 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className='flex flex-col md:flex-row gap-8 p-6 max-w-5xl mx-auto'>
            <div className=" flex justify-center items-center">
                <img src={product.image} alt="" className="w-64 h-64 object-contain" />

            </div>
            <div>
                <span className="text-sm text-gray-500 capitalize">{product.category}  </span>

                <h3 className="text-xl font-semibold mt-2">{product.title}</h3>
                <h4 className="text-2xl text-[#b5651d] font-bold mt-3">{product.price}<span className="text-sm text-gray-500 ml-2">{product.rating.rate}({product.rating.count} reviews)</span></h4>
                <p className="mt-4 text-gray-600 leading-relaxed">{product.description}</p>

                <button className="mt-6 bg-[#b5651d] hover:bg-[#965215] text-white px-6 py-2 rounded">Buy now</button>
            </div>

        </div>
    )
}

export default ProductDetails