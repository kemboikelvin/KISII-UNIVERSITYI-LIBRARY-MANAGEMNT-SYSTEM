const express = require('express');
const { authenticate } = require('../middlewares/authMiddleware');
const { verifyStudent, lookupIsbn } = require('../controllers/externalController');

const externalRoute = express.Router();

externalRoute.get('/students/:regNo/verify', verifyStudent);
externalRoute.get('/students/verify', verifyStudent);
externalRoute.get('/isbn/:isbn', authenticate, lookupIsbn);

module.exports = externalRoute;