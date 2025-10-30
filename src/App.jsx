
import { BrowserRouter, Route, Routes } from 'react-router-dom';

import HomePage from './Pages/HomePage/HomePage';
import Header from './Components/Shared/Header/Header';
import Random from './Components/Random';
import Tabs from './Components/Tabs';

import { useState } from 'react';
export default function App() {

  let [count, setCount] = useState(0);
  
function handleClick(){
setCount(2)
}
  return (<>

    {/* <BrowserRouter>

      <Header />
      <Routes>

        <Route path='/' element={<HomePage />}></Route>
        <Route path="/about" element={<h1>About Page</h1>}></Route>
<Route path="/random" element={<Random />}></Route>
      </Routes>
      

    </BrowserRouter> */}

    {/* <Tabs/> */}
    <button onClick={handleClick}></button>
    {count}

  </>)


}