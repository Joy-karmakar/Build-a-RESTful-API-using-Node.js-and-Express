
module.exports = (req, res, next) => {
  const start = Date.now();

  res.on("finish", () => {
    const elapsed = Date.now() - start;
    console.log(`${req.method} ${req.originalUrl} - Status: ${res.statusCode} - ${elapsed}ms`);
  });

  next();
};
