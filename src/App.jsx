
import { BrowserRouter, Route, Routes } from 'react-router-dom';

import HomePage from './Pages/HomePage/HomePage';
import Header from './Components/Shared/Header/Header';
import Random from './Components/Random';
import Tabs from './Components/Tabs';

import { useRef } from 'react';
import UseRef from './Components/UseRef';
import Carousel from './Carousel';
export default function App() {

  // let [count, setCount] = useState(0);

  // function handleClick() {
  //   setCount(2)
  // }

  // let normal = 0;

  // function handleRefClick() {
  //   count.current++;
  //   console.log(count)
  // }

  // function handleNormalClick() {
  //   normal++;
  //   console.log(normal);
  // }

  // let count = useRef(430);
  // console.log(count)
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
    {/* <button onClick={handleClick}></button>
    {count} */}


    {/* useRef count */}

    {/* {count.current} */}

    {/* <UseRef/>
     */}
     <Carousel/>


  </>)


}