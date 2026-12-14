const express = require('express');
const { listFines, getFine, calculateLoanFine, payFine } = require('../controllers/fineController');
const { authenticate } = require('../middlewares/authMiddleware');

const fineRoute = express.Router();

fineRoute.use(authenticate);
fineRoute.get('/', listFines);
fineRoute.post('/calculate', calculateLoanFine);
fineRoute.get('/:id', getFine);
fineRoute.post('/', calculateLoanFine);
fineRoute.post('/:id/pay', payFine);

module.exports = fineRoute;