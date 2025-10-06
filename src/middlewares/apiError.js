export const errorHandler = (error, request, reply) => {
    let statusCode = error.statusCode || 500;
    let errorCode = error.code || '';
    let errorMessage =
      (error.validation && error.validation.length > 0 && error.validation[0].message) ||
      error.message || '';
  
    reply.code(statusCode).send({
      success: false,
      errorCode,
      message: errorMessage,
    });
  };
  