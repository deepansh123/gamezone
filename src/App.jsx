import { useState } from 'react'
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import ProductSection from './components/ProductSection/ProductSection';
import Footer from './components/Footer/Footer';

function App() {

  return (
    <>
      <Navbar></Navbar>
      <main>
        <Hero></Hero>
        <ProductSection></ProductSection>
      </main>
      <Footer></Footer>
    </>
  )
}

export default App
