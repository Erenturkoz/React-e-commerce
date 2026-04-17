import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
// Silme ikonu için react-icons'dan şık bir çöp kutusu ekledik
import { FiTrash2 } from "react-icons/fi";
import '../css/Basket.css'
import { clearProducts, removeProduct } from '../redux/slices/basketSlice';

function Basket() {
    const { products } = useSelector((store) => store.basket);
    const dispatch = useDispatch();

    const totalAmount = products?.reduce((total, product) => {
        return total + (product.price * product.quantity);
    }, 0) || 0;

    return (
        <div className="basket-container">
            <h2 className="basket-title">Sepetim</h2>

            <button
                className="remove-item-btn"
                title="Ürünü Sil"
                onClick={() => { dispatch(clearProducts()) }}
            >
                Tümünü temizle
                <FiTrash2 />
            </button>

            {(!products || products.length === 0) ? (
                <div className="empty-basket">
                    <p>Sepetinizde henüz ürün bulunmamaktadır.</p>
                </div>
            ) : (
                <div className="basket-items-wrapper">
                    {
                        products.map((product) => {
                            return (
                                <div key={product.id} className="basket-item">

                                    <div className="basket-item-image-wrapper">
                                        <img
                                            src={product.image || product.img}
                                            alt={product.title}
                                            className="basket-item-image"
                                        />
                                    </div>

                                    <div className="basket-item-info">
                                        <h3 className="basket-item-title">{product.title}</h3>
                                        <p className="basket-item-quantity">
                                            Adet: <span className="highlight-quantity">{product.quantity}</span>
                                        </p>
                                    </div>
                                    <div className="basket-item-actions">
                                        <div className="basket-item-price">
                                            ${(product.price * product.quantity).toFixed(2)}
                                        </div>
                                        <button
                                            className="remove-item-btn"
                                            title="Ürünü Sil"
                                            onClick={() => { dispatch(removeProduct(product.id)) }}
                                        >
                                            <FiTrash2 />
                                        </button>
                                    </div>

                                </div>
                            )
                        })
                    }

                    <div className="basket-summary">
                        <h3>Genel Toplam:</h3>
                        <h3 className="total-amount">${totalAmount.toFixed(2)}</h3>
                    </div>

                    <button className="checkout-btn">
                        Alışverişi Tamamla
                    </button>
                </div>
            )}
        </div>
    )
}

export default Basket