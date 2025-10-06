const deleteAccountSchema = {
    params: {
      type: 'object',
      properties: {
      }
    },
    response: {
      200: {
        type: 'object',
        properties: {
          statusCode: { type: 'number' },
          message: { type: 'string' },
          data: { type: 'null' },
        },
      },
    },
  };
  
  export default deleteAccountSchema;
  