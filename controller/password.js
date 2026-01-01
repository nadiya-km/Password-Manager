const Password = require('../model/Password-model');
const crypto = require('crypto-js');
const {
	decryptEmail,
	decryptPswrd,
	generateKey,
	encryptEmail,
	encryptPswrd,
} = require('../utils/cryptoService');

exports.getPasswords = async (req, res) => {
	const data = await Password.find().sort({ _id: -1 });

	const decryptedData = data.map((item) => {
		try {
			// using secretkey
			const decryptedEmail = decryptEmail(item.email);

			// Decrypt password using dynamic key
			const passwordKey = generateKey(item.site, decryptedEmail);
			const decryptedPassword = decryptPswrd(item.password, passwordKey);

			return {
				...item.toObject(),
				email: decryptedEmail,
				password: decryptedPassword,
			};
		} catch (err) {
			console.log('Decryption error for item:', item._id, err.message);
			return item.toObject();
		}
	});
	res.render('home', { data: decryptedData });
};

exports.addPassword = async (req, res) => {
	const { site, email, password } = req.body;

	// encrypt email
	const encryptedEmail = encryptEmail(email);

	// site+email key
	const passwordKey = generateKey(site, email);

	// encrypt with key
	const encryptedPassword = encryptPswrd(password, passwordKey);

	await Password.create({
		site: site,
		email: encryptedEmail,
		password: encryptedPassword,
	});

	res.redirect('/');
};

//dlt
exports.deletePassword = async (req, res) => {
	await Password.findByIdAndDelete(req.params.id);
	res.redirect('/');
};

exports.editPassword = async (req, res) => {
	const data = await Password.findById(req.params.id);

	const decryptedEmail = decryptEmail(data.email);

	const passwordKey = generateKey(data.site, decryptedEmail);
	const decryptedPassword = decryptPswrd(data.password, passwordKey);

	res.render('edit', {
		data: {
			...data.toObject(),
			email: decryptedEmail,
			password: decryptedPassword,
		},
	});
};

exports.postEdit = async (req, res) => {
	const { site } = await Password.findById(req.params.id);
	const { email, password } = req.body;

	// Encrypt updated email & password
	const passwordKey = generateKey(site, email);
	const encryptedEmail = encryptEmail(email);
	const encryptedPassword = encryptPswrd(password, passwordKey);

	await Password.findByIdAndUpdate(req.params.id, {
		email: encryptedEmail,
		password: encryptedPassword,
	});

	res.redirect('/');
};
