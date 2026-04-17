import React from 'react'
import '../css/Products.css'
import '../App.css'
import { useNavigate } from 'react-router-dom'

function Product({ product }) {

    const { id, price, image, title, description } = product
    // console.log(product.image)
    const navigate = useNavigate()

    return (
        <div className="product-card" onClick={() => navigate("/product/details/" + id)} >
            <div className="product-image-container">
                <img src={image} alt={title} className="product-image" />
            </div>

            <div className="product-info">
                <h2 className="product-title">{title}</h2>
                {description && (
                    <p className="product-description">{description}</p>
                )}

                <div className="product-price">${price}</div>
            </div>
        </div>
    )
}

export default Product