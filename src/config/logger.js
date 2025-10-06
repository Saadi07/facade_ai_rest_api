import { createLogger, format, transports } from "winston";

const enumerateErrorFormat = format(info => {
  if (info.message instanceof Error) {
    info.message = Object.assign({
      message: info.message.message,
      stack: info.message.stack
    }, info.message);
  }

  if (info instanceof Error) {
    return Object.assign({
      message: info.message,
      stack: info.stack
    }, info);
  }

  return info;
});
const logger = createLogger({
  level: process.env.NODE_ENV === "production" ? "info" : "debug",
  format: format.combine(
    enumerateErrorFormat(),
    format((info) => ({ ...info, level: info.level.toUpperCase() }))(),
    format.align(),
    format.colorize(),
    format.prettyPrint(),
    format.simple(),
    format.splat(),
    format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
    format.printf(
      (info) => `[${info.timestamp}] ${info.level}: ${info.message}`
    )
  ),
  transports: [new transports.Console()],
});

export const info = logger.info.bind(logger);
export const error = logger.error.bind(logger);