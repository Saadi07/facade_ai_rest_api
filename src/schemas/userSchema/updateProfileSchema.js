const updateProfileSchema = {
  body: {
    type: 'object',
    properties: {
      firstName: { type: 'string'},
      lastName: { type: 'string'},
      phone: { type: 'object', minLength: 10, maxLength: 15 },
      image: { type: 'string', format: 'binary' },
    },
    required: ['userId'],
  },
  response: {
    200: {
      type: 'object',
      properties: {
        statusCode: { type: 'number' },
        message: { type: 'string' },
      },
    },
  },
  consumes: ['multipart/form-data']
};

export default updateProfileSchema;