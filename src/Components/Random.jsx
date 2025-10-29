
import { useEffect, useState } from "react";

function Random() {
    const [count, setCount] = useState(0);
    useEffect(() => {
        console.log("Random Component Mounted");
    },[count])


    return (<>
        <button onClick={() => setCount(count + 1)}>
            +
        </button>
        {count}

        <button onClick={()=>setCount(count - 1)}>
            -
        </button>  </>)
}


export default Random;
