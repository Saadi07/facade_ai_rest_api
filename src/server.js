import mongooseConnection from "./database/db.js";
import app from './app.js';
import { PORT } from './config/vars.js';
import { info, error as _error } from './config/logger.js';

let server;

mongooseConnection.once('open', () => {
    server = app.listen({ port: parseInt(PORT, 10), host: "0.0.0.0" }, (err) => {
        if (err) {
            throw err;
        } else {
            info(`Listening to port ${PORT}`);
        }
    });
});

mongooseConnection.on('error', (error) => {
    _error(error.stack);
    process.exit(1);
});

const exitHandler = () => {
    if (server) {
        server.close(() => {
            info('Server closed');
            process.exit(1);
        });
    } else {
        process.exit(1);
    }
};

const unexpectedErrorHandler = (error) => {
    _error(error.stack);
    exitHandler();
};

process.on('uncaughtException', unexpectedErrorHandler);
process.on('unhandledRejection', unexpectedErrorHandler);

process.on('SIGTERM', () => {
    info('SIGTERM received');
    if (server) {
        server.close();
    }
});