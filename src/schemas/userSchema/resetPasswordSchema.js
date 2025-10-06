const resetPasswordSchema = {
    body: {
      type: 'object',
      properties: {
        password: { type: 'string', minLength: 6 },
        confirmPassword: { type: 'string', minLength: 6 }
      },
      required: ['password', 'confirmPassword'],
    },
    response: {
      200: {
        type: 'object',
        properties: {
          statusCode: { type: 'number' },
          message: { type: 'string' },
        },
      },
    }
  };
  
  export default resetPasswordSchema;