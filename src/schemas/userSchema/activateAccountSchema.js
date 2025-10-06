const activateAccountSchema = {
    querystring: {
        type: 'object',
        properties: {}
      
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
                        email: { type: 'string', format: 'email' },
                        phone: { type: 'string' },
                        image: { type: 'string'},
                        roles: { type: 'array' },
                        isActive: { type: 'number' },
                        accessToken: { type: 'string' },
                        refreshToken: { type: 'string' }
                    },
                },
            },
        }
    },
};

export default activateAccountSchema;