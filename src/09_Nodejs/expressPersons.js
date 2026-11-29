// REST api for the page www/personsForm.html (in memory data)
const express = require('express');
const app = express();
const port = 4000;
app.use(express.json());
app.use(express.static(__dirname + "/www"));

let persons = [
    { id: 1, name: "Nick", phone: "6900000001", age: 22 },
    { id: 2, name: "Mary", phone: "6900000002", age: 25 }
];

app.get('/api/persons', (req, res) => res.json(persons));
app.post('/api/persons', (req, res) => {
    const p = req.body;
    if (persons.some(x => x.id == p.id)) return res.status(409).json("Id already exists");
    persons.push(p);
    res.json("Person added");
});
app.put('/api/persons/:id', (req, res) => {
    const i = persons.findIndex(x => x.id == req.params.id);
    if (i < 0) return res.status(404).json("Person not found");
    persons[i] = req.body;
    res.json("Person updated");
});
app.delete('/api/persons/:id', (req, res) => {
    const n = persons.length;
    persons = persons.filter(x => x.id != req.params.id);
    res.status(n === persons.length ? 404 : 200)
        .json(n === persons.length ? "Person not found" : "Person deleted");
});
app.listen(port, () => console.log("Server listening at " + port));
