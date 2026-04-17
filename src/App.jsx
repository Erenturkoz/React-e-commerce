import { useState } from 'react'
import './App.css'
import PageContainert from './containers/PageContainert'
import Header from './components/Header'
import ProductLise from './components/ProductList'
import RouterConfig from './config/RouterConfig'
import Loading from './components/Loading'
import Drawer from '@mui/material/Drawer'
import { useDispatch, useSelector } from 'react-redux'
import Basket from './components/Basket'
import { setDrawer } from './redux/slices/basketSlice'

function App() {

  const { products, drawer } = useSelector((store) => store.basket)
  const dispath = useDispatch();

  return (
    <div>
      <PageContainert>
        <Header />
        <RouterConfig />
        <Loading />
        <Drawer open={drawer} onClose={() => dispath(setDrawer())} anchor='right'>
          <Basket />
        </Drawer>
      </PageContainert>
    </div>
  )
}

export default App
