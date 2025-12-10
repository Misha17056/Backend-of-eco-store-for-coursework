const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'Eco Shop API',
      version: '1.0.0',
      description: 'REST API documentation for Eco Shop API',
    },
    servers: [
      { url: 'http://localhost:3000', description: 'Local' },
      { url: 'http://localhost:5000', description: 'Local Alt' }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
      schemas: {
        // Core models
        Category: {
          type: 'object',
          properties: {
            _id: { type: 'string', format: 'objectId' },
            name: { type: 'string' },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' },
          },
        },
        Product: {
          type: 'object',
          properties: {
            _id: { type: 'string', format: 'objectId' },
            name: { type: 'string' },
            category: { type: 'string', format: 'objectId' },
            price: { type: 'number' },
            stock: { type: 'number' },
            description: { type: 'string' },
            attributes: {
              type: 'object',
              properties: {
                weight: { type: 'number' },
                manufacturer: { type: 'string' },
                organic: { type: 'boolean' },
              },
            },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' },
          },
        },
        Customer: {
          type: 'object',
          properties: {
            _id: { type: 'string', format: 'objectId' },
            full_name: { type: 'string' },
            contacts: {
              type: 'object',
              properties: {
                email: { type: 'string', format: 'email' },
                phone: { type: 'string' },
              },
              required: ['email', 'phone'],
            },
            address: {
              type: 'object',
              properties: {
                city: { type: 'string' },
                street: { type: 'string' },
                building: { type: 'string' },
              },
            },
            order_history: {
              type: 'array',
              items: { type: 'string', format: 'objectId' },
            },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' },
          },
        },
        OrderItem: {
          type: 'object',
          properties: {
            product: { type: 'string', format: 'objectId' },
            quantity: { type: 'number', minimum: 1 },
            price_at_purchase: { type: 'number' },
          },
          required: ['product', 'quantity', 'price_at_purchase'],
        },
        Order: {
          type: 'object',
          properties: {
            _id: { type: 'string', format: 'objectId' },
            customer: { type: 'string', format: 'objectId' },
            items: { type: 'array', items: { $ref: '#/components/schemas/OrderItem' } },
            total: { type: 'number' },
            status: { type: 'string', enum: ['pending', 'payed', 'cancelled', 'shipping', 'delivering', 'done'] },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' },
          },
        },
        User: {
          type: 'object',
          properties: {
            _id: { type: 'string', format: 'objectId' },
            username: { type: 'string' },
            role: { type: 'string', enum: ['manager', 'customer'] },
            customer: { type: 'string', format: 'objectId' },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' },
          },
        },
        // Request bodies (from Joi create/update)
        CategoryCreate: {
          type: 'object',
          properties: { name: { type: 'string' } },
          required: [],
        },
        CategoryUpdate: {
          type: 'object',
          properties: { name: { type: 'string' } },
          additionalProperties: false,
        },
        ProductCreate: {
          type: 'object',
          properties: {
            name: { type: 'string' },
            category: { type: 'string', format: 'objectId' },
            price: { type: 'number', minimum: 0 },
            stock: { type: 'number', minimum: 0 },
            description: { type: 'string' },
            attributes: {
              type: 'object',
              properties: {
                weight: { type: 'number', minimum: 0 },
                manufacturer: { type: 'string' },
                organic: { type: 'boolean' },
              },
            },
          },
          required: ['name', 'category', 'price', 'stock'],
        },
        ProductUpdate: { $ref: '#/components/schemas/ProductCreate' },
        CustomerCreate: {
          type: 'object',
          properties: {
            full_name: { type: 'string' },
            contacts: { $ref: '#/components/schemas/Customer/properties/contacts' },
            address: { $ref: '#/components/schemas/Customer/properties/address' },
          },
          required: ['full_name', 'contacts'],
        },
        CustomerUpdate: { $ref: '#/components/schemas/CustomerCreate' },
        OrderCreate: {
          type: 'object',
          properties: {
            customer: { type: 'string', format: 'objectId' },
            items: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  product: { type: 'string', format: 'objectId' },
                  quantity: { type: 'number', minimum: 1 },
                },
                required: ['product', 'quantity'],
              },
              minItems: 1,
            },
            status: { type: 'string', enum: ['pending', 'payed', 'cancelled', 'shipping', 'delivering', 'done'] },
          },
          required: ['customer', 'items', 'status'],
        },
        OrderStatusUpdate: {
          type: 'object',
          properties: { status: { type: 'string', enum: ['pending', 'payed', 'cancelled', 'shipping', 'delivering', 'done'] } },
          required: ['status'],
        },
        UserCreate: {
          type: 'object',
          properties: {
            username: { type: 'string' },
            password: { type: 'string' },
            role: { type: 'string', enum: ['manager', 'customer'] },
            customer: { type: 'string', format: 'objectId' },
          },
          required: ['username', 'password', 'role'],
        },
        UserUpdate: { $ref: '#/components/schemas/UserCreate' },
        AuthLogin: {
          type: 'object',
          properties: { username: { type: 'string' }, password: { type: 'string' } },
          required: ['username', 'password'],
        },
      },
    },
  },
  apis: [
    './routes/*.js',
  ],
};

const specs = swaggerJsdoc(options);
module.exports = specs;
