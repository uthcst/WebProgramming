const express = require('express')
const port = process.env.PORT || 4000;

const app = express();
// to parse the data sent by the client
app.use(express.urlencoded({ extended: false }));
app.use(express.static(__dirname + '/www'));
// temporary database for users
const USERS = {
    'user1': 'password1',
    'user2': 'password2'
}

// routing for the login page
app.post('/login', (req, res) => {
    // get username from the client form data
    const username = req.body.username;
    const password = Object.hasOwn(USERS, username) ? USERS[username] : undefined;
    // only if the user exists and the passwords are equal
    if (password !== undefined && password === req.body.password) {
        // storing username after passwords validity
        res.cookie('username', username, { httpOnly: true });
        res.send('Logged in successfully!')
    }
    else {
        res.status(401).send('Failed to login!')
    }
})
// routing for logout
app.get('/logout', (req, res) => {
    res.clearCookie('username');
    res.redirect('/')
})
app.listen(port, () => {
    console.log("Server listening at " + port);
});
