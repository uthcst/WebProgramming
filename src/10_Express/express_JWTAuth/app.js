const express = require('express');
const jwt = require('jsonwebtoken');
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
const port = process.env.PORT || 4000;

const users = { 'user1': 'password1', 'user2': 'password2' };


app.use(express.static(__dirname + "/www"));

app.post('/login', (req, res) => {
    // get username from the client form data
    const username = req.body.username;
    const password = users[username];
    if (password && password === req.body.password) {
        jwt.sign({ username: username }, 'secretkey', { expiresIn: '1h' }, (err, token) => {
          res.status(200).json(token);
        })
    }
    else {
        res.sendStatus(401);
    }
})
//JWT Authentication
function isAuthenticated(req, res, next) {
    const bearerHeader = req.headers['authorization'];
    if (typeof bearerHeader !== 'undefined') {
        const bearer = bearerHeader.split(' ');
        const bearerToken = bearer[1];
        jwt.verify(bearerToken, 'secretkey', (err, authData) => {
            if (err)
                res.sendStatus(403);
            else if (users[authData?.username])
                next();
            else
                res.sendStatus(403);
        });
    } else {
        res.sendStatus(403);
    }
}
app.get('/api/data', isAuthenticated, function (req, res) {
    const data = [{ name: 'Nick', age: 21 }, { name: 'Maria', age: 22 }];
    res.status(200).json(data);
})
app.listen(port, function () {
    console.log("Server listening at port " + port)
});
