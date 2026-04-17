import React, { useEffect, useState } from 'react' // useState eklendi
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import { setSelectedProduct } from '../redux/slices/productSlice'
import '../css/ProductDetails.css'
import { addToBasket } from '../redux/slices/basketSlice'

function ProductDetails() {
    const { id } = useParams()
    const dispatch = useDispatch()
    const { products, selectedProduct } = useSelector((store) => store.product)

    // Ürün adedi için state (Varsayılan 1)
    const [quantity, setQuantity] = useState(1)

    const addBasket = () => {
        const payload = {
            id,
            price,
            image,
            title,
            description,
            quantity
        }

        dispatch(addToBasket(payload))
    }

    useEffect(() => {
        if (products && products.length > 0 && id) {
            const product = products.find(p => p.id.toString() === id);
            if (product) {
                dispatch(setSelectedProduct(product));
            }
        }
    }, [products, id, dispatch]);

    // Ürün sayısını azaltma fonksiyonu (1'in altına düşmesini engeller)
    const decrement = () => {
        if (quantity > 1) {
            setQuantity(quantity - 1)
        }
    }

    // Ürün sayısını artırma fonksiyonu
    const increment = () => {
        setQuantity(quantity + 1)
    }

    if (!selectedProduct || !selectedProduct.image) {
        return <div className="product-details-container loading">Ürün yükleniyor...</div>;
    }

    const { price, image, title, description } = selectedProduct

    return (
        <div className="product-details-container">
            <div className="product-grid">

                {/* Sol Sütun: Ürün Görseli */}
                <div className="product-image-section">
                    <img src={image} alt={title} className="product-detail-image" />
                </div>

                {/* Sağ Sütun: Ürün Detayları */}
                <div className="product-info-section">
                    <h1 className="product-detail-title">{title}</h1>
                    <p className="product-detail-description">{description}</p>

                    {/* Fiyatı butonların üstüne, daha görünür bir yere taşıdık */}
                    <div className="product-detail-price">${price}</div>

                    {/* Alt Kısım: Adet ve Sepete Ekle */}
                    <div className="product-detail-footer">

                        {/* Adet Seçici */}
                        <div className="quantity-selector">
                            <button onClick={decrement} className="qty-btn">-</button>
                            <span className="qty-value">{quantity}</span>
                            <button onClick={increment} className="qty-btn">+</button>
                        </div>

                        {/* Sepete Ekle Butonu */}
                        <button onClick={addBasket} className="add-to-cart-btn">
                            Sepete Ekle
                        </button>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProductDetails