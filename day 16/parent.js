import { useState } from "react";
import ChildComponent from "./child";
export default function ParentComponent() {
    let [n1, setN1] = useState(0)
    let [n2, setN2] = useState(0)
    let [res, setRe] = useState(0)
    function changeResult(v) {
        setRe(v)
    }
    return <div>
        <table border={1}>
            <tr><th>
         Num1: <input type="number" onBlur={(e) => { setN1(e.target.value) }} />
        <br></br>
        Num2 :<input type="number" onBlur={(e) => { setN2(e.target.value) }} />
        <p>Result = {res} </p>
            </th></tr>
       <tr><th>
        <ChildComponent f1={changeResult}
            num1={parseInt(n1)} num2={parseInt(n2)}></ChildComponent>
        </th></tr>
        </table>
    </div>

}

