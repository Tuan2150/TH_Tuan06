import React from 'react'
import { useParams } from 'react-router-dom';
export default function Products() {
    const { productID } = useParams();
  return (
    
    <div>
        <h1>
            Product ID: {productID}
        </h1>
    </div>
  )
}
