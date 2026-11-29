const express = require('express');  
const app = express(); 
const port = process.env.PORT || 4000; 
app.get('/', (req, res) => {
   res.send('Welcome. Get Received')
 })
app.get("/about", function (req, res) {
  res.send("About");
});
 app.post('/', (req, res) => {
   res.send('Post')
 })
app.listen(port, function () {
  console.log("Server listening at port " + port);
});
