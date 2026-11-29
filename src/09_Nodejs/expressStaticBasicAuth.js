//based on https://gist.github.com/eshwaryaddanapudi/a9d385557b1b9320f5cb
const express = require('express');
const app = express();
const port = 4000;
app.use(express.static(__dirname + "/www"));

app.get('/api/test', function (req, res) {
	if (req.headers.authorization === undefined) {
		res.set('WWW-Authenticate', 'Basic realm="test"');
		res.status(401).send('Please provide WWW-Authorization using basic in headers with base 64 encoding');
	}
	else {
		//grab the encoded value
		const encoded = req.headers.authorization.split(' ')[1];
		// decode it using base64
		const decoded = Buffer.from(encoded, 'base64').toString();
		const name = decoded.split(':')[0];
		const password = decoded.split(':')[1];
		// check if the passed username and password match with the values in our database.
		// this is dummy validation.
		if (name === password) {
			const namesObj = [{ name: 'Eshwar', place: 'Hyderabad' }, { name: 'Prasad', place: 'New York' }, { name: 'Yaddanapudi', place: 'San Francisco' }];
			res.status(200).json(namesObj);
		}
		else {
			res.status(403).send('Invalid authorization data provided. Please check username and pwd');
		}
	}
})
app.listen(port, function () {
	console.log("Express static listening at port " + port)
})
