const express = require('express');
const app = express();
const port = 4000;
// parses the data of html forms (application/x-www-form-urlencoded)
app.use(express.urlencoded({ extended: false }));
app.get('/', function (req, res) {
    res.sendFile(__dirname + '/www/index.html');
});
app.get('/addBookForm', function (req, res) {
    res.sendFile(__dirname + '/www/addBookForm.html');
});
app.post('/addBook', function (req, res) {
    const book = {
        author: req.body.author,
        title: req.body.title,
        year: req.body.year
    }
    // plain text: the user input is not interpreted as html
    res.type('text/plain').send(book.title + ' Submitted Successfully!');
});
app.listen(port, function () {
    console.log('Server is running at ', port);
});
