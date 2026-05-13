const express = require('express');
const router = express.Router();
const candidateController = require('../Controller/candidateController');

router.post('/reg',candidateController.regCanditate);
router.get('/view',candidateController.getCandidate);
router.get('/view/:id',candidateController.getCandidateById);
router.put('/edit/:id',candidateController.updateCandidate);
router.delete('/:id',candidateController.deleteCandidate);

module.exports = router;