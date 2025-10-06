const changePasswordSchema = {
    body: {
      type: 'object',
      properties: {
        oldPassword: { type: 'string', minLength: 6 },
        confirmPassword: { type: 'string', minLength: 6 },
        newPassword: { type: 'string', minLength: 6 }
      },
      required: ['oldPassword', 'confirmPassword', 'newPassword'],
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
  
  export default changePasswordSchema;