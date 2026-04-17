import React, { useState } from 'react';
import '../css/Header.css';
import { FaShoppingBasket } from "react-icons/fa";
import { CiLight } from "react-icons/ci";
import { MdDarkMode } from "react-icons/md";
import { useNavigate } from 'react-router-dom';
import Badge from '@mui/material/Badge';
import { useDispatch, useSelector } from 'react-redux';
import Drawer from '@mui/material/Drawer';
import Basket from './Basket';
import { setDrawer } from '../redux/slices/basketSlice';

function Header() {
    // true = Light Mode, false = Dark Mode
    const [isLightMode, setIsLightMode] = useState(true);

    const navigate = useNavigate()
    const dispatch = useDispatch()

    const { products, drawer } = useSelector((store) => store.basket)

    const changeTheme = () => {
        setIsLightMode(!isLightMode);

        // Body'e 'dark-theme' sınıfını ekleyip çıkarıyoruz
        if (isLightMode) {
            document.body.classList.add('dark-theme');
        } else {
            document.body.classList.remove('dark-theme');
        }
    }

    return (
        <header className='header-container'>
            <div className='flex-row' onClick={() => navigate("/")}>
                <img className='logo' src="./src/images/logo.png" alt="E-Ticaret Logo" />
                <h1 className='logo-text'>Hepsi Şurada</h1>
            </div>

            <div className='flex-row'>
                <div className='search-container'>
                    <input
                        className='search-input'
                        type="text"
                        placeholder="Ne aramıştınız?"
                    />
                </div>

                <div className='icon-container'>
                    <div className="basket-wrapper">
                        <Badge onClick={() => dispatch(setDrawer())} badgeContent={products.length} color="error">
                            <FaShoppingBasket className='icon basket-icon' />
                        </Badge>
                    </div>
                    <div className="theme-toggle" onClick={changeTheme}>
                        {isLightMode ? <MdDarkMode className='icon' /> : <CiLight className='icon' />}
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Header;