import { useEffect, useState } from "react"

export default function Text(){


 function handler(){
     setCount(count +1)
     console.log("count"+count)
            let table = document.getElementById("outputTable");
            let newRow = table.insertRow(table.rows.length);
            newRow.insertCell(0).innerHTML = count;
 }

 const [count,setCount]= useState(0)
 useEffect(()=>{
    console.log("INSIDE USE-EFFECT")},[count])
    return(
         <>
         <h3>ENTER NAME</h3>
        <input type="text" onBlur={}></input>
         <table id="outputTable" border={1}>
        <tr>
            <td><h1>COUNT</h1></td>
        </tr>
    </table>
         </>

    )
}