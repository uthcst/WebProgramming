const fs = require('fs');
const nick = {
    name: "nick",
    age: 20
}
const mary = {
    name: "mary",
    age: 21
}
const aFileName = './www/data/persons.json';
const aJsonString = JSON.stringify([nick, mary]);
//write to file
fs.writeFile(aFileName, aJsonString, function (err) {
    if (err) throw err;
    console.log('Saved!');
    //read from file (after the file has been written)
    fs.readFile(aFileName, function (err, data) {
        if (err) throw err;
        const [p1, p2] = JSON.parse(data);
        console.log(p1, p2);
    });
});
