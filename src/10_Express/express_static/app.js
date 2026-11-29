const express = require('express');
const cookieParser = require('cookie-parser');
const port = process.env.PORT || 4000;
const app = express();
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
//set a cookie
app.get('/setCookie', (req, res) => {
    res.cookie("myCookie", "myCookieValue");
    res.send(`<div>myCookie has been saved successfully</div>
          <div>Check your browser at Developer Tools - Application -
          Storage - Cookies </div>`);
});
//show the saved cookies
app.get('/getCookie', (req, res) => {
    console.log(req.cookies.myCookie);
    res.type('text/plain').send(req.cookies.myCookie || '');
});
// clear the cookie
app.get('/clearCookie', (req, res) => {
    res.clearCookie('myCookie');
    res.send('Cookie cleared');
})
app.use(express.static(__dirname + "/www"));
//Serves requests starting with /pictures 
app.use('/pictures', express.static(__dirname + '/www/images'));
app.listen(port, function () {
    console.log("Server listening at port " + port);
});
