import React from 'react'
import { useParams } from 'react-router-dom';
export default function Products() {
    const { productID } = useParams();
  return (
    
    <div>
        <nav>
            <Link to ='./Products/1'>Iphone</Link>
            <Link to ='./Products/2'>SamSung</Link>
            <Link to ='./Products/3'>Laptop</Link>
        </nav>
        <h1>
            Product ID: {productID}
        </h1>
    </div>
  )
}
