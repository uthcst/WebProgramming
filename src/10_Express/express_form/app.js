const express = require('express');
const app = express();
const port = process.env.PORT || 4000;
app.use(express.urlencoded({ extended: false }));
app.get('/', function (req, res) {
    res.sendFile(__dirname + '/www/index.html');
});
app.post('/addBook', function (req, res) {
    const book = {
        author: req.body.author,
        title: req.body.title,
        year: req.body.year
    }
    res.type('text/plain').send(book.title + ' submitted successfully!');
});
app.listen(port, function () {
    console.log('Server is running at ', port);
});
