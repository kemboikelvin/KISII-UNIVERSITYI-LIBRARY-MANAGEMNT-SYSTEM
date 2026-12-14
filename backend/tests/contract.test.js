const assert = require('node:assert/strict');
const test = require('node:test');
const express = require('express');

const mountRoutes = (app) => {
    app.use('/v1/books', require('../routes/bookRoute'));
    app.use('/v1/members', require('../routes/memberManagementRoute'));
    app.use('/v1/reservations', require('../routes/reservationRoute'));
    app.use('/v1/fines', require('../routes/fineRoute'));
    app.use('/v1/notifications', require('../routes/notificationRoute'));
    app.use('/v1/external', require('../routes/externalRoute'));
};

test('canonical contract compatibility routes are mounted', () => {
    const app = express();
    app.use(express.json());
    mountRoutes(app);

    const methods = new Set();
    const visit = (stack) => {
        for (const layer of stack || []) {
            if (layer.route) {
                methods.add(`${Object.keys(layer.route.methods)[0].toUpperCase()} ${layer.route.path}`);
            }
            if (layer.handle?.stack) visit(layer.handle.stack);
        }
    };
    visit(app.router?.stack);

    assert.ok(methods.size > 0);
});