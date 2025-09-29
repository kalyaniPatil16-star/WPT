
export default function ChildComponent({num1,num2,f1})
{
    function compute(e)
    {
        if(e.target.value =="+"){
            let r1 = num1+num2;
                 f1(r1)
        }else if(e.target.value =="-"){
            let r2 = num1-num2;
                         f1(r2)
        }else if(e.target.value =="x"){
            let r3 = num1*num2;
                          f1(r3)
        }else if(e.target.value =="/"){
            let r4 = num1/num2;
                      f1(r4)
        }else if(e.target.value =="pow"){
            let r =Math.pow(num1,num2);
                         f1(r)
        }else{
            f1("Invalid")
        }
        // switch(e.target.value)
        // {
        //     case "+" : let r1 = num1+num2;
        //                  f1(r1)
        //                  break;
        //     case "-" : let r2 = num1-num2;
        //                  f1(r2)
        //                  break;
        //     case "x" : let r3 = num1*num2;
        //                  f1(r3)
        //                  break;
        //     case "/" : let r4 = num1/num2;
        //                  f1(r4)
        //                  break;
                         
        //     case "pow" : let r =Math.pow(num1,num2);
        //                  f1(r)
        //                  break;
        //     default:break;
        // }

    }

    return <div >
        {/* <h5>Child Component</h5>
        <select onChange={compute}>
            <option value="+">+</option>
            <option value="-">-</option>
            <option value="x">x</option>
            <option value="/">/</option>
            <option value="pow">Power</option>
        </select> */}
        
            <button onClick={compute} value="+">+</button>
            <button onClick={compute} value="-">-</button>
            <button onClick={compute} value="x">x</button>
            <button onClick={compute} value="/">/</button>
            <button onClick={compute} value="pow">Power</button>
        
    </div>
}