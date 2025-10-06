const signupSchema = {
  body: {
    type: 'object',
    properties: {
      username: { type: 'string', minLength: 3 },
      firstName: { type: 'string', minLength: 3 },
      lastName: { type: 'string', minLength: 3 },
      email: { type: 'string', format: 'email' },
      phone: { type: 'string', minLength: 10, maxLength: 15 },
      password: { type: 'string', minLength: 6 },
    },
    required: ['firstName', 'lastName', 'email', 'password'],
  },
  response: {
    201: {
      type: 'object',
      properties: {
        statusCode: { type: 'number' },
        message: { type: 'string' },
        data: {
          type: 'object',
          properties: {
            firstName: { type: 'string' },
            lastName: { type: 'string' },
            email: { type: 'string' },
            phone: { type: 'string' },
          },
        },
      },
    },
  }
};

export default signupSchema;