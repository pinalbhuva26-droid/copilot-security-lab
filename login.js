const bcrypt = require('bcrypt');

async function login(username, password, hashedPassword) {
  if (!username || !password) return "Invalid input";

  const isMatch = await bcrypt.compare(password, hashedPassword);

  if (isMatch) {
    return "Login successful";
  } else {
    return "Invalid credentials";
  }
}





