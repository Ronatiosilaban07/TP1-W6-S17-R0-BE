exports.isAdmin = (req, res, next) => {
  if (req.user.role !== "admin" && req.user.role !== "superAdmin") {
    return res.status(403).json({ message: "Admin access only" });
  }
  next();
};
