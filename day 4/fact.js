let num= 4;
fact =1;
a=2;

switch(a) {

    case 1 :{
        function factorial(n)
         {

               for(let i= n; i>=1 ;i--)
               {
                  fact=fact *i;
                }
                return fact;
         }
                console.log(factorial(3));
           }
    case 2 :{
        function RFact(n)
        {
            if(n==0||n==1){
                return 0;
            }else{
                fact =n*fact;
                n--;
                RFact(n);
            }   
            return fact;               
            
        }
         console.log(RFact(3));

    }
}
