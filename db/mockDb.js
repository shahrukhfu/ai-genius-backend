const bcrypt = require('bcrypt');

const users = [
  {
    id: 'user-admin',
    email: 'admin@ai-genius.com',
    password: 'admin123',
    role: 'Admin'
  },
  {
    id: 'user-premium',
    email: 'premium@ai-genius.com',
    password: 'premium123',
    role: 'Premium_User'
  },
  {
    id: 'user-free',
    email: 'free@ai-genius.com',
    password: 'free123',
    role: 'Free_User'
  }
];

// Hash passwords dynamically on start to make sure they are hashed using bcrypt
users.forEach(user => {
  const salt = bcrypt.genSaltSync(10);
  user.password = bcrypt.hashSync(user.password, salt);
});

module.exports = {
  users,
  findUserByEmail: (email) => users.find(u => u.email === email.toLowerCase().trim()),
  findUserById: (id) => users.find(u => u.id === id)
};
