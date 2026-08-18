function errorHandler(error, _req, res, _next) {
  if (process.env.NODE_ENV !== 'test') console.error(error);

  if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
    return res.status(400).json({ success: false, message: 'Invalid JSON payload' });
  }

  if (error.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: Object.values(error.errors).map((item) => item.message)
    });
  }

  if (error.name === 'CastError') {
    return res.status(400).json({ success: false, message: 'Invalid task ID' });
  }

  if (error.statusCode) {
    return res.status(error.statusCode).json({ success: false, message: error.message });
  }

  return res.status(500).json({ success: false, message: 'Internal server error' });
}

module.exports = errorHandler;
