/**
 * Formats success responses
 * @param {Object} res - Express response object
 * @param {number} statusCode - HTTP status code
 * @param {string} message - Success message
 * @param {Object} data - Response data
 */
exports.successResponse = (res, statusCode = 200, message = 'Success', data = null) => {
  const response = {
    status: 'success',
    message,
    data
  };
  return res.status(statusCode).json(response);
};

/**
 * Formats error responses
 * @param {Object} res - Express response object
 * @param {number} statusCode - HTTP status code
 * @param {string} message - Error message
 * @param {Object} errors - Detailed errors
 */
exports.errorResponse = (res, statusCode = 500, message = 'Internal Server Error', errors = null) => {
  const response = {
    status: 'error',
    message,
    ...(errors && { errors })
  };
  return res.status(statusCode).json(response);
};
