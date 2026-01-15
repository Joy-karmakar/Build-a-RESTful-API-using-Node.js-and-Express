module.exports = (req, res, next) => {
  const method = req.method;
  const { id, firstName, lastName, hobby } = req.body;

  if (method === "POST") {
    if (!id || !firstName || !lastName || !hobby) {
      return res.status(400).json({
        error: "Invalid input. Required fields for POST: id, firstName, lastName, hobby"
      });
    }
  }

  if (method === "PUT") {
    if (!firstName || !lastName || !hobby) {
      return res.status(400).json({
        error: "Invalid input. Required fields for PUT: firstName, lastName, hobby (id is in URL)"
      });
    }
  }

  next();
};
