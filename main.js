const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const FILE_PATH = path.join(__dirname, 'users.json');

app.use(express.json());


const readUsers = () => {
  if (!fs.existsSync(FILE_PATH)) {
    fs.writeFileSync(FILE_PATH, '[]', 'utf-8');
  }
  const data = fs.readFileSync(FILE_PATH, 'utf-8');
  return JSON.parse(data || '[]');
};

const writeUsers = (users) => {
  fs.writeFileSync(FILE_PATH, JSON.stringify(users, null, 2), 'utf-8');
};

// 1. Add a new user 
app.post('/user', (req, res) => {
  const { name, age, email } = req.body;
  const users = readUsers();

  const emailExists = users.some((u) => u.email === email);
  if (emailExists) {
    return res.status(400).json({ message: 'Email already exists.' });
  }

  // Generate ID
  const newId = users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1;
  const newUser = { id: newId, name, age, email };

  users.push(newUser);
  writeUsers(users);

  res.status(201).json({ message: 'User added successfully.' });
});

// 2. Update user by ID 
app.patch('/user/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { name, age, email } = req.body;
  const users = readUsers();

  const userIndex = users.findIndex((u) => u.id === id);
  if (userIndex === -1) {
    return res.status(404).json({ message: 'User ID not found.' });
  }

  // Track which field was updated for the dynamic response message
  let updatedField = 'data';
  if (name !== undefined) {
    users[userIndex].name = name;
    updatedField = 'name';
  }
  if (age !== undefined) {
    users[userIndex].age = age;
    updatedField = 'age';
  }
  if (email !== undefined) {
    users[userIndex].email = email;
    updatedField = 'email';
  }

  writeUsers(users);
  res.json({ message: `User ${updatedField} updated successfully.` });
});

// 3. Delete user by ID 
app.delete(['/user/:id', '/user'], (req, res) => {
  const rawId = req.params.id || req.body.id;
  const id = parseInt(rawId);
  const users = readUsers();

  const userIndex = users.findIndex((u) => u.id === id);
  if (userIndex === -1) {
    return res.status(404).json({ message: 'User ID not found.' });
  }

  users.splice(userIndex, 1);
  writeUsers(users);

  res.json({ message: 'User deleted successfully.' });
});

// 4. Get user by name 
app.get('/user/getByName', (req, res) => {
  const { name } = req.query;
  const users = readUsers();

  const user = users.find(
    (u) => u.name.toLowerCase() === String(name).toLowerCase()
  );

  if (!user) {
    return res.status(404).json({ message: 'User name not found.' });
  }

  res.json(user);
});

// 5. Get all users 
app.get('/user', (req, res) => {
  const users = readUsers();
  res.json(users);
});

// 6. Filter users by minimum age 
app.get('/user/filter', (req, res) => {
  const minAge = parseInt(req.query.minAge);
  const users = readUsers();

  const filteredUsers = users.filter((u) => u.age >= minAge);

  if (filteredUsers.length === 0) {
    return res.status(404).json({ message: 'no user found' });
  }

  res.json(filteredUsers);
});

// 7. Get user by ID 
app.get('/user/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const users = readUsers();

  const user = users.find((u) => u.id === id);
  if (!user) {
    return res.status(404).json({ message: 'User not found.' });
  }

  res.json(user);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});