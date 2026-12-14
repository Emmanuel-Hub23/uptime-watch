export function notFound(req, res) {
  res.status(404).json({ success: false, message: 'Route not found: ' + req.originalUrl });
}

export function errorHandler(err, req, res, next) {
  const status = err.status || 500;
  if (status === 500) console.error(err);

  let message = 'Something went wrong on the server';
  if (err.type === 'entity.parse.failed') {
    message = 'Invalid JSON in the request body';
  } else if (status < 500) {
    message = err.message;
  }

  res.status(status).json({ success: false, message });
}