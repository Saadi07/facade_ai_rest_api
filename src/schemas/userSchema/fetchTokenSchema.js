const fetchTokenSchema = {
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
                        accessToken: { type: 'string' },
                        refreshToken: { type: 'string' }
                    },
                },
            },
        }
    },
};

export default fetchTokenSchema;