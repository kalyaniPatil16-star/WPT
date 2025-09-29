function fetchData(callback) {
    console.log('All arguments:', process.argv);
    let a = process.argv[3];// read the command line arg
    for (let i = 1; i < 100; i++) {
         if (i%3==0 && i%5==0){
            console.log("foobar",i)

        }
        
        else if(i%3==0){
            console.log("bar",i)
        }
        else if (i%5==0 ){
            console.log("foo",i)
        }
        
        
        
        
        
    }
}

// node Args.js 12 15 18 16 

fetchData()