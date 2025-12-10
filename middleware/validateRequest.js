module.exports = (schema) => {
  return async (req, res, next) => {
    try {
      if (typeof schema === 'function' && !schema.validate) {
        await schema(req, res);
        return next();
      }

      const { error, value } = schema.validate(req.body, {
        abortEarly: false,
        stripUnknown: true,
        allowUnknown: false
      });

      if (error) {
        return res.status(400).json({
          status: 'error',
          errors: error.details.map(d => ({ message: d.message, path: d.path }))
        });
      }

      req.body = value;
      next();
    } catch (e) {
      return res.status(400).json({ status: 'error', message: e.message });
    }
  };
};
