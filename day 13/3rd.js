const exp = require('express');
const data = require('./MOCK_DATA.json');
const port = 3000;
const e = exp();

// // Middleware to parse JSON bodies
// e.use(exp.json());

// // GET all users
// e.get('/users', (req, res) => {
//     res.json(data);
// });

// // GET a single user by ID
// e.get('/users/:id', (req, res) => {
//     const id = Number(req.params.id);
//     const user = data.find(user => user.id === id);
//     if (user) {
//         return res.json(user);
//     }
// });

// // DELETE a user by ID
// e.delete('/users/:id', (req, res) => {
//     const idToDelete = Number(req.params.id);
//     const initialLength = data.length;
//     const filteredData = data.filter(user => user.id !== idToDelete);

//     if (filteredData.length < initialLength) {
//         return res.json(idToDelete);
//     }
// });

// POST a new user
e.post('/users', (req, res) => {
    const newUser = req.body;
    // Assign a new ID based on the current array length
    newUser.id = data.length + 1;
    data.push(newUser);
    return res.status(201).json(newUser); // 201 Created
});

e.listen(port, () => {
    console.log("live");
});