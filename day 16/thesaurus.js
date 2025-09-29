export default function Calculator1(props) {
    let num1 = parseFloat(props.n1);
    let num2 = parseFloat(props.n2);
    let num3 = parseFloat(props.n3);

    function Calc() {
        switch (num3) {
            case 1:{
                return (num1 + num2);
            }

            case 2:{
                return (num1 - num2);
            }

            case 3:{
                return (num1 * num2);
            }

             case 4:{
                return (num1 / num2);
            }

            default:{
                return("invalid");
            }
    }
}
    return (
        <>
        <h1>{Calc()}</h1>
        </>
    )

}