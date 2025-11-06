
import { useEffect, useRef, useState } from "react"

function UseRef() {



    //      const inputRef = useRef();
    //      const hi =useRef();
    //      console.log(inputRef.current);
    //      console.log(hi)


    // useEffect(()=>{

    //     inputRef.current.focus();
    //     inputRef.current.value="hello"


    // })
    let [num, setNum] = useState(1)
    let prev = useRef();

  

    useEffect(() => {
        console.log("render")
        prev.current = num;
    }, [num])







    return (<>
        {num}
        <br />
{prev.current}

        <button onClick={() => {
            setNum(num++)
        }}></button>
        {/* 
        <input ref={inputRef} type="text" placeholder=""   />
        <button ref={hi}></button> */}



    </>)


}

export default UseRef