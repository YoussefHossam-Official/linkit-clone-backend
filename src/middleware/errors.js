import { StatusCodes } from 'http-status-codes';

export const notFound = (req, res, next) => {
  res.status(StatusCodes.NOT_FOUND).json({ message: 'Not Found' });
};

export const errorHandler = (err, req, res, next) => {
  console.error(err);
  const status = err.status || err.statusCode || StatusCodes.INTERNAL_SERVER_ERROR;
  const message = err.message || 'Server Error';
  res.status(status).json({ message });
};
