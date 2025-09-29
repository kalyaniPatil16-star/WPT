
let a=process.argv[2]
let b=process.argv[3]

const p = new Promise((res,rej)=>{
    if(a >=1 && b >=1){
        res(console.log("positive",a*b))
    }
    else{
        rej(console.log("negative"))
    }
});

