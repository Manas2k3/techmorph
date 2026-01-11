const express = require('express');
const router = express.Router();
const { submitJobApplication, upload } = require('../controllers/applyController');

router.post('/', upload.single('resume'), submitJobApplication);

module.exports = router;
