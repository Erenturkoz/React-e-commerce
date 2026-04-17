import { createSlice } from '@reduxjs/toolkit'

const getBasketFromStorage = () => {
    if (localStorage.getItem("basket")) {
        return JSON.parse(localStorage.getItem("basket"))
    }
    return []
}

const initialState = {
    products: getBasketFromStorage(),
    drawer: false,
}

const writeFromBasketToStorage = (basket) => {
    localStorage.setItem("basket", JSON.stringify(basket))
}


export const basketSlice = createSlice({
    name: "basket",
    initialState,
    reducers: {
        addToBasket: (state, action) => {
            const findProduct = state.products && state.products.find((product) => product.id === action.payload.id)

            if (findProduct) {
                const extractedProducts = state.products.filter((product) => product.id !== action.payload.id)
                findProduct.quantity += action.payload.quantity
                state.products = [...extractedProducts, findProduct]
                writeFromBasketToStorage(state.products)

            } else {
                state.products = [...state.products, action.payload]
                writeFromBasketToStorage(state.products)
            }
        },
        setDrawer: (state) => {
            state.drawer = !state.drawer
        },
        removeProduct: (state, action) => {
            // action.payload içinden silinecek ürünün ID'si gelecek
            const idToRemove = action.payload;

            // 1. Ürünü Redux state'inden (ekrandan) sil
            state.products = state.products.filter((product) => product.id !== idToRemove);

            // 2. Güncel listeyi hemen LocalStorage'a kaydet
            localStorage.setItem("basket", JSON.stringify(state.products));
        },

        // Sepeti tamamen boşaltmak istersen diye:
        clearProducts: (state) => {
            state.products = [];
            localStorage.removeItem("basket");
        }
    }
})

export const { addToBasket, setDrawer, removeProduct, clearProducts } = basketSlice.actions

export default basketSlice.reducer