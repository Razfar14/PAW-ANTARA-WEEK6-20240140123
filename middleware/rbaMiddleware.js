/**
 * Middleware RBAC untuk membatasi akses berdasarkan role.
 * 
 * @param {Array<string>} allowedRoles - Daftar role yang diperbolehkan (misal: ['admin'])
 */
const checkRole = (allowedRoles) => {
  return (req, res, next) => {
    // Memastikan user sudah terautentikasi dan memiliki role
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).send("Forbidden: Anda tidak memiliki akses ke halaman/fitur ini.");
    }
    next();
  };
};

module.exports = checkRole;
