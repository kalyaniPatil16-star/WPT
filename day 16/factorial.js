export default function Fact(props){
    let num=parseFloat(props.num1)
    let fact=1                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         
    function Fact1(){
        for(let i=1;i<=num;i++){
            fact=fact*i
        }
         return(fact)
    }
     return(<> 
     <h1>factorial:{Fact1()}</h1> 
    </>)
}
