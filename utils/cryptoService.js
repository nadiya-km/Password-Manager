const crypto = require('crypto-js');

//for password
exports.generateKey = (site, email) => {
	return crypto.SHA256(site + email + process.env.SECRET).toString();
};

exports.encryptEmail = (email) => {
	return crypto.AES.encrypt(email, process.env.SECRET).toString();
};
exports.encryptPswrd = (password, generatedKey) => {
	return crypto.AES.encrypt(password, generatedKey).toString();
};

exports.decryptEmail = (email) => {
	return crypto.AES.decrypt(email, process.env.SECRET).toString(crypto.enc.Utf8);
};
exports.decryptPswrd = (password, generatedKey) => {
	return crypto.AES.decrypt(password, generatedKey).toString(crypto.enc.Utf8);
};
