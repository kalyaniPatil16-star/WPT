export default function Calulator(props) {

    let n1 = parseFloat(props.num1);
    let n2 = parseFloat(props.num2);

    function Addition() {
        return (n1 + n2);
    }
    function Substraction(){
        return (n1 - n2);
    }
    
    return (
        <>
            <p>Calculator </p>
            <h1> Addition  : {Addition()} </h1>
            <h1> Substraction  : {Substraction()} </h1>
            <h1> Multiplication  : {n1 * n2} </h1>
             <h1> Multiplication  : {n1 / n2} </h1>
        </>
    )





}