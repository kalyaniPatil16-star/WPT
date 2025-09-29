import { useEffect, useState } from "react"

export default function Counter1(){
    let [count,setcount]=useState(0)

       useEffect(()=>{
         console.log("IN useEffect")},[count]
       );

    function handler(){
        setcount(count + 1)
        console.log("Count " + count);
    }

    return(
        <div>
            <h1>count {count}</h1>
            <button onClick={handler}>click</button>
        </div>
    )
}