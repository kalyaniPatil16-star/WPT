

function fact(b) {
    if(b==1){
        return 1;  
    }
    else{
        return b*( fact(b-1))
    }    
}
let a = process.argv[2];// read the command line arg
console.log(fact(a));