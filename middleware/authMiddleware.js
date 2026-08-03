/**
 * Protects routes by checking for a valid authentication cookie.
 *
 * @param {Object} req - The Express request object.
 * @param {Object} res - The Express response object.
 * @param {Function} next - The next middleware function.
 * @returns {void}
 */
const authMiddleware = (req, res, next) => {
  const token = req.cookies.auth_token;
  const userDataCookie = req.cookies.user_data;

  if (!token || !userDataCookie){
    return res.redirect("/login");
  }

  try{
    const userData = JSON.parse(userDataCookie);
    req.user = userData;
    res.locals.user = userData;

    next();
  } catch(error){
    console.error("Error parsing user data cookie:", error);
    res.clearCookie("user_data");
    res.redirect("/login");
  }
};

module.exports = authMiddleware;
