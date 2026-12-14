const express = require('express');
const { authenticate } = require('../middlewares/authMiddleware');
const { registerMember } = require('../controllers/memberController');
const {
    registerMemberByStaff,
    listMembers,
    getMember,
    updateMember,
    deactivateMember,
    getBorrowingHistory
} = require('../controllers/memberManagementController');

const memberManagementRoute = express.Router();

memberManagementRoute.post('/', registerMember);
memberManagementRoute.get('/', authenticate, listMembers);
memberManagementRoute.get('/:id', authenticate, getMember);
memberManagementRoute.put('/:id', authenticate, updateMember);
memberManagementRoute.patch('/:id', authenticate, updateMember);
memberManagementRoute.post('/:id/deactivate', authenticate, deactivateMember);
memberManagementRoute.patch('/:id/deactivate', authenticate, deactivateMember);
memberManagementRoute.get('/:id/loans', authenticate, getBorrowingHistory);

module.exports = memberManagementRoute;
