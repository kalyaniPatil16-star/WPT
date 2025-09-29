const server = require('http');
server.createServer((req,res)=>{
    console.log("Method "+ req.method);
    if(req.method == 'GET'){
        res.write("THiS IS GET METHOD");
    }
    if(req.method == 'POST'){
        res.write("THiS IS POST METHOD");
    }
    res.end();
}).listen(3200,()=>
{
    console.log("SERVER IS LIVE");
})