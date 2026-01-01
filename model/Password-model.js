const mongoose = require('mongoose');

const passwordSchema = new mongoose.Schema({
	site: { type: String, required: true },
	email: { type: String, required: true },
	password: { type: String, required: true },
});

module.exports = mongoose.model('Password', passwordSchema);
