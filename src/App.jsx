import { useState } from "react"
import Counter from "./Components/Counter"
import CounterWithoutState from "./Components/CounterWIthoutState"




function App() {

  const [count, setCount] = useState(0)
  return (

    <>

    {/* this is commented out to signify different components and difference between state and normal variable */}
      {/* <Counter/> */}
      {/* <CounterWithoutState/> */}
    </>
  )
}

export default App