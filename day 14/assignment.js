const express = require('express');
const f = require('fs');
const p = require('path');
const data = require('./MOCK_DATA.json');
const port = 3000;
const app = express();


app.get('/users', (req, res) => {
    res.json(data);
});


app.get('/users/:id ', (req, res) => {
    const id = Number(req.params.id);  // 15
    const user = data.find(
        user => user.id === id
    )
    return res.json(user);
});


app.delete('/users/:id', (req, res) => {
    const id = Number(req.params.id);  // 15
    
    const userIndex = data.findIndex(
        user => user.id === id
    )
    if (userIndex === -1)
        return res.status(404).send('Data not found');

    const deletedItem = data.splice(userIndex, 1);
    return res.json("Deleted ");
});

app.use(express.urlencoded({ extended: false }))
app.post('/adduser', (req, res) => {
    const dat = req.body;// 
    console.log("data " + data1);
    data.push(
        { dat, id: data.length + 1 });
    f.writeFile('./MOCK_DATA.json',
        JSON.stringify(data), (err) => {
            console.log(err)
        });
    return res.json("data added ");
})
app.get('/aboutus', (req, res) => {
    const t = p.join(__dirname, 'aboutus.html');
    console.log(t);
    res.sendFile(t);
});
app.listen(port)
console.log("From Start Script ");