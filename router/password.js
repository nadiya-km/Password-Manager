const express = require('express');
const router = express.Router();
const controller = require('../controller/password');

router.get('/', controller.getPasswords);
router.post('/add', controller.addPassword);

router.get('/delete/:id', controller.deletePassword);

router.get('/edit/:id', controller.editPassword);
router.post('/update/:id', controller.postEdit);

module.exports = router;
