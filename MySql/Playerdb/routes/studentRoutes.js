const express = require('express');
const playerController = require('../controller/student.js');
const router = express.Router();

router.post('/add',playerController.addEntries);
router.get('/studentlist',playerController.showEntries);
router.put('/:id',playerController.updateEntries);
router.delete('/:id',playerController.deleteEntries);

module.exports = router;