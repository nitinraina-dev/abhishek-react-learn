
import { useState, useEffect } from "react";


function Tabs() {


    const [tab, setTab] = useState("users")
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState([]);

    console.log(data)

    useEffect(() => {

        setLoading(true);



        fetch(`https://jsonplaceholder.typicode.com/${tab}`)
            .then(res => res.json())
            .then(d => {
                setData(d.slice(0,10))
                setLoading(false);

            })



    }, [tab])





    return (

        <>
            <h1>Tabs Component</h1>

            <button onClick={() => {
                return setTab("users")
            }}>Users</button>
            <button onClick={() => setTab("posts")}>Posts</button>
            <button onClick={() => setTab("comments")}>Comments</button>

            <section>
                {loading ? <p>Loading...</p> : <>{

                    data.map(i=>{return <h1>{i.id} {i.email}</h1>})
                }
                </>}

            </section>
        </>
    )
}
export default Tabs;    