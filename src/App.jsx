import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'

//import of components
import HomePage from "./Pages/HomePage.jsx"
import AboutPage from "./Pages/AboutPage.jsx"
import ShopPage from "./Pages/SingleProductPage.jsx"
import ContactPage from "./Pages/ContactPage.jsx"
import SigninPage from "./Pages/SigninPage.jsx"
import SignupPage from "./Pages/SignupPage.jsx"
import { AppProvider } from './Context/AppContext.jsx'
import CartPage from './Pages/CartPage.jsx'
import ProductPage from './Pages/ProductPage.jsx'
import SingleProductPage from './Pages/SingleProductPage.jsx'
import WishlistPage from './Pages/WishlistPage.jsx'


const App = () => {
  return (
      < >

     {/*Toast Notification System */}
        <Toaster
        position="top-right"
        toastOptions ={{
          duration:2500,
          style:{
            fontSize:'20px',
          },
        }}
        />
   
       <BrowserRouter>
         <AppProvider>
          <Routes>
        
           <Route path='/' element={<HomePage/>}/>
           <Route path='/about' element={<AboutPage/>}/>
           <Route path='/shop' element={<ShopPage/>}/> 
           <Route path='/contact' element={<ContactPage/>}/> 
           <Route path='/cart' element={<CartPage/>}/>
           <Route path='/products' element={<ProductPage/>}/>
           <Route path='/products/:id' element={<SingleProductPage/>}/>
           <Route path='/signin' element={<SigninPage/>}/>
           <Route path='/signup' element={<SignupPage/>}/> 
           <Route path='/wishlist' element={<WishlistPage/>}/>
          
          </Routes>
         </AppProvider>
        </BrowserRouter>
       

    </>
  )
}

export default App



