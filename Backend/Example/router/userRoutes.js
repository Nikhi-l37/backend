const express = require('express');
const router = express.Router();
const controller = require('../controller/usercontroller');

router.post('/',controller.createuser);
router.get('/',controller.getuser);
router.put('/:id',controller.updateuser);
router.delete('/:id',controller.deleteuser);

module.exports = router;