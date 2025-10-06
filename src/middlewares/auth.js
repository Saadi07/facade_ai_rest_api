import jwt from 'jsonwebtoken';
import { ACCESS_SECRET_KEY } from '../config/vars.js';
import { CommonErrorHelper } from '../helpers/errorHelper.js';

function verifyToken(token, secretKey, errorType, request, next) {
    jwt.verify(token, secretKey, (err, decoded) => {
        if (err) {
            throw errorType;
        } else {
            request.user = decoded;
            next();
        }
    });
}

export function authenticate(request, reply, next) {
    if (request.headers && request.headers.authorization) {
        const parts = request.headers.authorization.split(' ');

        if (parts.length !== 2) {
            throw CommonErrorHelper.MissingToken();
        }

        let token = parts[1];
        verifyToken(token, ACCESS_SECRET_KEY, CommonErrorHelper.InvalidToken(), request, next);
    } else {
        throw CommonErrorHelper.MissingToken();
    }
}


function hasAdminRole(decoded) {
    return  decoded.role === 'admin' || decoded.role === 'superadmin';
}

export function isAdmin(request, reply, next) {
    if (request.headers && request.headers.authorization) {
        const parts = request.headers.authorization.split(' ');

        if (parts.length !== 2) {
            throw CommonErrorHelper.MissingToken();
        }

        let token = parts[1];
        const decoded = jwt.verify(token, ACCESS_SECRET_KEY);

        if (hasAdminRole(decoded)) {
            next();
        } else {
            reply.status(401).send({statusCode: 400, code: "Unauthorized", message: "Unauthorized"});
        }
    } else {
        throw CommonErrorHelper.MissingToken();
    }
}