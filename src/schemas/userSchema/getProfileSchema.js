const getProfileSchema = {
  querystring: {
    type: "object",
    properties: {},
  },
  response: {
    200: {
      type: "object",
      properties: {
        statusCode: { type: "number" },
        message: { type: "string" },
        data: {
          type: "object",
          properties: {
            _id: { type: "string" },
            username: { type: "string" },
            email: { type: "string", format: "email" },
            phone: { type: "string" },
            firstName: { type: "string" },
            lastName: { type: "string" },
            city: { type: "string" },
            address: { type: "string" },
            country: { type: "string" },
            roles: { type: "array" },
            isActive: { type: "number" },
            profileImage: { type: "string" },
            coverImage: { type: "string" },
            worker: {
              type: "object",
              properties: {
                //_id: { type: 'string' },
                //userId: { type: 'string' },
                // defaultLocation: { type: 'string' },
                about: {
                  type: "object",
                  properties: {
                    description: { type: "string" },
                    location: {
                      type: "object",
                      properties: {
                        lattitude: { type: "string" },
                        longitude: { type: "string" },
                      },
                    },
                  },
                },
                dateOfBirth: { type: "string", format: "date" },
                qualifications: {
                  type: "object",
                  properties: {
                    education: { type: "array" },
                    workExperience: { type: "array" },
                    languageSkills: { type: "array" },
                  },
                },
                departmentSubscriptions: { type: "array" },
                defaultLocation: { type: "string" },
                yearsOfExperience: { type: "number" },
                languageSkills: { type: "array" },
                resume: { type: "string" },
                transportation: { type: "array" },
                approvalStatus: { type: "string" },
              },
            },
            portfolio: { type: "array" },
            customer: {
              type: "object",
              properties: {
                // _id: { type: 'string' },
                // userId: { type: 'string' },
                cvr: { type: "string" },
                approvalStatus: { type: "string" },
              },
            },
          },
        },
      },
    },
  },
};

export default getProfileSchema;
