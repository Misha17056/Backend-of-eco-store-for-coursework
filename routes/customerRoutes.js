const express = require('express');
const router = express.Router();

const customerController = require('../controllers/customerController');
const validate = require('../middleware/validateRequest');
const { customerCreateSchema, customerUpdateSchema } = require('../validators/customerValidator');
const { authRequired, allowRoles } = require('../middleware/authMiddleware');

/**
 * @openapi
 * tags:
 *   - name: Customers
 *     description: Customer management
 */

/**
 * @openapi
 * /customers:
 *   get:
 *     tags: [Customers]
 *     summary: List customers
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: List of customers
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items: { $ref: '#/components/schemas/Customer' }
 *       401: { description: Unauthorized }
 *       403: { description: Forbidden }
 */
router.get('/', authRequired, allowRoles('manager'), customerController.getAll);

/**
 * @openapi
 * /customers/{id}:
 *   get:
 *     tags: [Customers]
 *     summary: Get customer by id
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Customer with order history populated
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Customer' }
 *       401: { description: Unauthorized }
 *       404: { description: Not found }
 */
router.get('/:id', authRequired, customerController.getOne);

/**
 * @openapi
 * /customers:
 *   post:
 *     tags: [Customers]
 *     summary: Create customer
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/CustomerCreate' }
 *     responses:
 *       201:
 *         description: Created
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Customer' }
 *       400: { description: Validation error }
 *       401: { description: Unauthorized }
 *       403: { description: Forbidden }
 */
router.post('/', authRequired, allowRoles('manager'), validate(customerCreateSchema), customerController.create);

/**
 * @openapi
 * /customers/{id}:
 *   put:
 *     tags: [Customers]
 *     summary: Update customer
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
 *           schema: { $ref: '#/components/schemas/CustomerUpdate' }
 *     responses:
 *       200:
 *         description: Updated customer
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Customer' }
 *       400: { description: Validation error }
 *       401: { description: Unauthorized }
 *       404: { description: Not found }
 */
router.put('/:id', authRequired, validate(customerUpdateSchema), customerController.update);

/**
 * @openapi
 * /customers/{id}:
 *   delete:
 *     tags: [Customers]
 *     summary: Delete customer
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Deleted }
 *       401: { description: Unauthorized }
 *       403: { description: Forbidden }
 *       404: { description: Not found }
 */
router.delete('/:id', authRequired, allowRoles('manager'), customerController.delete);

module.exports = router;