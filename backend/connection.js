const mongoose = require('mongoose');

const dns = require("node:dns/promises");
dns.setServers(["1.1.1.1", "8.8.8.8"]);

const url ='mongodb+srv://Dugdug13:Dugdug1308@cluster0.fk8lfh5.mongodb.net/mydb?appName=Cluster0'
mongoose.connect(url)

//synchronous connection - a promise is returned and we can use then and catch to handle the result of the connection attempt
.then((result) => {
    console.log('connected to database');
}).catch((err) => {
    console.log('error connecting to database', err);
});

module.exports = mongoose;

//asynchronous connection - we can use async/await to handle the connection attempt