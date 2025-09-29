let i;
let a=[];
for(i=0 ; i<10 ;i++){
     a[i] =parseInt(process.argv[i+2]) ;
}
let sum =0;
console.log("even Numbers")
for(i=0 ; i<10 ;i++){
    if(a[i]%2==0){
      console.log(a[i]);
      sum =  a[i] + sum;
     }
}
console.log("sum of even no ",sum);
console.log("Even Index");
for(i=2 ; i<12 ;i++){
    if(i%2==0){
     console.log(process.argv[i]);
    }
}
function prime(num){
     if(num==0){
          return 0;
     }
     if(num==2){
          return 1;
     }
     for(i=0;i<10;i++){
          if(num %i===0){
               return 0;
          }
     }
     return 1;
}
console.log("prime numbers are:")
for(i=0;i<10;i++){
     if(prime(a[i]) == 1){
          console.log(a[i]);
     }
}






