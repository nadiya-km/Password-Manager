require('dotenv').config();
const express = require('express');
const app = express();
const connectdb = require('./config/db');

app.use(express.urlencoded());
app.set('view engine', 'ejs');

const passwordRoutes = require('./router/password');
app.use('/', passwordRoutes);

app.use((req, res) => {
	return res.status(404).send('404 page not found ');
});
port = process.env.PORT || 5000;
connectdb();
app.listen(port, () => {
	console.log(`app is running on ${port}`);
});
