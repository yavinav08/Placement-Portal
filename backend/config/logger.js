import pino from 'pino';

// const logger = pino({
//  transport: {
//    target: 'pino-pretty',
//    options: {
//      colorize: true
//    }
//  },
//  destination : {
//   dest: '/logs/logs.log', // omit for stdout
//   minLength: 1, // Buffer before writing
//   sync: true // Asynchronous logging
//  }
// });


// const fileTransport = pino.transport({
//   target: 'pino/file',
//   options: { destination: `./logs/app.log` },
// });

const destination = pino.destination({ 
  dest: './logs/app.log',
  minLength: 20,
  sync: false 
}); 

const logger = pino(
  {
    level: process.env.PINO_LOG_LEVEL || 'info',
    formatters: {
      level: (label) => {
        return { level: label.toUpperCase() };
      },
    },
    timestamp: pino.stdTimeFunctions.isoTime,
  },
  destination
);

logger.info('Logger initialized');

export default logger;

