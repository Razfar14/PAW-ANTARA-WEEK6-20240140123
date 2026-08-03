/**
 * Validates user login credentials.
 *
 * @param {string} username - The provided username.
 * @param {string} password - The provided password.
 * @returns {boolean} True if credentials are valid, false otherwise.
 */

const users =[
  {
    username:"admin",
    password:"12345678",
    role:"admin"
  },
  {
    username:"user",
    password:"87654321",
    role:"user"
  }
];

const loginUser = (username, password) => {
  const user = users.find(
    (u) => u.username === username && u.password === password
  );
  return user || null;
};

module.exports = { loginUser };
