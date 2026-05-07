
import React from 'react'
import { Link } from 'react-router-dom'

function ProductCard(props) {
    return (
        <>
            <div className="border rounded-lg p-4 shadow relative">

                <img src={props.product.image} alt="" className='w-full h-40 object-contain mb-3 mt-4 ' />
                <div className='absolute top-1 right-3 border rounded-md text-sm px-2 bg-[#b5651d] text-taupe-100 py-1'>
                    <p>{props.product.category}</p>
                </div>
                <div>
                    <h6 className="text-sm font-medium">{props.product.title}</h6>
                    <h5 className="text-lg text-[#b5651d] font-bold mt-2">₹{props.product.price}</h5>
                    <Link to={`/products/${props.product.id}`} className="text-[#b5651d] text-sm mt-2 inline-block">View More</Link>
                </div>
            </div>
        </>
    )
}

export default ProductCard