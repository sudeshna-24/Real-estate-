const express = require('express');
const router = express.Router();

// Hardcoded users — no database needed for auth
const USERS = [
  { id: 1, name: 'Admin User',  email: 'admin@propvista.com',  password: 'admin123' },
  { id: 2, name: 'John Agent',  email: 'john@propvista.com',   password: 'john123'  },
  { id: 3, name: 'Sarah Agent', email: 'sarah@propvista.com',  password: 'sarah123' },
  { id: 4, name: 'Demo User',   email: 'demo@propvista.com',   password: 'demo123'  }
];

// POST /api/auth/login
router.post('/login', (req, res) => {
  const { email, password } = req.body;

  const user = USERS.find(u => u.email === email && u.password === password);

  if (!user) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }

  // Return user info — no JWT, frontend just stores name in localStorage
  res.json({ user: { id: user.id, name: user.name, email: user.email } });
});

module.exports = router;
