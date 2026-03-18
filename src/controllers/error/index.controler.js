const errorHandler = (err, req, res, next) => {
  console.error(err);
  res.status(err.statusCode || 500).send(err)
};

export default errorHandler;