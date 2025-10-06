const loginSchema = {
    body: {
      type: 'object',
      properties: {
        email: { type: 'string', format: 'email' },
        password: { type: 'string', minLength: 6 },
      },
      required: ['email', 'password'],
    },
    response: {
      200: {
        type: 'object',
        properties: {
          statusCode: { type: 'number' },
          message: { type: 'string' },
          data: {
            type: 'object',
            properties: {
                _id: { type: 'string' },
                username: { type: 'string' },
                firstName: { type: 'string'},
                lastName: { type: 'string'},
                email: { type: 'string', format: 'email' },
                phone: { type: 'string' },
                city: { type: 'string'},
                address: { type: 'string'},
                country: { type: 'string'},
                profileImage: {type: 'string'},
                coverImage: {type: 'string'},
                roles: { type: 'array' },
                isActive: { type: 'number' },
                accessToken: { type: 'string' },
                refreshToken: { type: 'string' }
            },
          },
        },
      },
    }
  };
  
  export default loginSchema;