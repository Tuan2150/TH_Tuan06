import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Routes, Route, Link } from 'react-router-dom';
import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'
import NotFound from './components/NotFound'
import Products from './components/Products'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <nav>
        <Link to ='./Home'>Home</Link>
        <Link to ='./About'>About</Link>
        <Link to ='./Contact'>Contact</Link>
        <Link to ='./Products/1'>Iphone</Link>
      </nav>
      <Routes>
        <Route path='/Home' element = {<Home/>}></Route>
        <Route path='/About' element = {<About/>}></Route>
        <Route path= '/Contact' element = {<Contact/>}></Route>
        <Route path= '*' element ={<NotFound/>}></Route>
        <Route path='/Products/:productID' element={<Products/>}></Route>
      </Routes>
    </>
  )
}

export default App
