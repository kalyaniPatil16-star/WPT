const f = require('fs');
let d = "Data "
f.writeFile('newsample.txt', d, (err) => {
    console.log(err);
});
f.close('newsample.txt');



