const f = require('fs');
let name = 'MSG_FROM_EARTH.txt';
let data = "HEY,WE ARE HUMAN FROM EARTH";
f.writeFile(name, data, (err) => {
    if (err) {
        console.log(err);
    }
})
// f.unlink(name , (err)=>{
//     console.log(err);
// });
// f.rename(name , 'newName.txt' , (err)=>{
//     console.log(err);
// });
f.readFile(name, 'utf-8', (err, data) => {
    console.log(data.length);
    console.log(data);
    console.log(err);
})