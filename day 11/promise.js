const mypromise = new Promise((res,rejec)=>{
    let a= true;
    if(a==true){
        res(console.log("true"))
    }else{
        rejec(console.log("false"))
    }
});