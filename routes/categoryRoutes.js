const express = require('express');
const router = express.Router();

const categoryController = require('../controllers/categoryController');
const validate = require('../middleware/validateRequest');
const { categoryCreateSchema, categoryUpdateSchema } = require('../validators/categoryValidator');
const { authRequired, allowRoles } = require('../middleware/authMiddleware');

/**
 * @openapi
 * tags:
 *   - name: Categories
 *     description: Product categories
 */

/**
 * @openapi
 * /categories:
 *   get:
 *     tags: [Categories]
 *     summary: List categories
 *     responses:
 *       200:
 *         description: List of categories
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items: { $ref: '#/components/schemas/Category' }
 */
router.get('/', categoryController.getAll);

/**
 * @openapi
 * /categories/{id}:
 *   get:
 *     tags: [Categories]
 *     summary: Get category by id
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Category
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Category' }
 *       404: { description: Not found }
 */
router.get('/:id', categoryController.getOne);

/**
 * @openapi
 * /categories:
 *   post:
 *     tags: [Categories]
 *     summary: Create category
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/CategoryCreate' }
 *     responses:
 *       201:
 *         description: Created
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Category' }
 *       401: { description: Unauthorized }
 *       403: { description: Forbidden }
 *       400: { description: Validation error }
 */
router.post('/', authRequired, allowRoles('manager'), validate(categoryCreateSchema), categoryController.create);

/**
 * @openapi
 * /categories/{id}:
 *   put:
 *     tags: [Categories]
 *     summary: Update category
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
 *           schema: { $ref: '#/components/schemas/CategoryUpdate' }
 *     responses:
 *       200:
 *         description: Updated category
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Category' }
 *       401: { description: Unauthorized }
 *       403: { description: Forbidden }
 *       404: { description: Not found }
 */
router.put('/:id', authRequired, allowRoles('manager'), validate(categoryUpdateSchema), categoryController.update);

/**
 * @openapi
 * /categories/{id}:
 *   delete:
 *     tags: [Categories]
 *     summary: Delete category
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
router.delete('/:id', authRequired, allowRoles('manager'), categoryController.delete);

module.exports = router;