/**
 * Validates user login credentials.
 *
 * @param {string} username - The provided username.
 * @param {string} password - The provided password.
 * @returns {boolean} True if credentials are valid, false otherwise.
 */
const loginUser = (username, password) => {
  return username === "admin" && password === "12345678";
};

module.exports = { loginUser };
