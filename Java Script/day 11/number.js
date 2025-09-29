function factorial(num){
    if(num==1){
        return 1
    }
    else{
        return num*(factorial(num-1));
    }
}
let a= process.argv[2];
console.log (factorial(a));