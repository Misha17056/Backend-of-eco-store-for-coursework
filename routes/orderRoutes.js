const express = require('express');
const router = express.Router();

const { createOrder, updateOrderStatus } = require('../controllers/orderController');
const validate = require('../middleware/validateRequest');
const { orderCreateSchema, orderUpdateSchema } = require('../validators/orderValidator');
const { authRequired, allowRoles } = require('../middleware/authMiddleware');

/**
 * @openapi
 * tags:
 *   - name: Orders
 *     description: Order operations
 */

/**
 * @openapi
 * /orders:
 *   post:
 *     tags: [Orders]
 *     summary: Create order
 *     description: Creates an order in a MongoDB transaction, reserves stock, captures price_at_purchase, links order to customer.
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/OrderCreate' }
 *     responses:
 *       201:
 *         description: Created
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Order' }
 *       400: { description: Validation error or insufficient stock }
 *       401: { description: Unauthorized }
 */
router.post('/', authRequired, allowRoles('customer', 'manager'), validate(orderCreateSchema), createOrder);

/**
 * @openapi
 * /orders/{id}/status:
 *   patch:
 *     tags: [Orders]
 *     summary: Update order status
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/OrderStatusUpdate' }
 *     responses:
 *       200:
 *         description: Status updated
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Order' }
 *       401: { description: Unauthorized }
 *       403: { description: Forbidden }
 *       404: { description: Not found }
 */
router.patch('/:id/status', authRequired, allowRoles('manager'), validate(orderUpdateSchema), updateOrderStatus);

module.exports = router;