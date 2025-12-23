import User from '../models/User.js';

export const listUsers = async (req, res) => {
  try {
    const users = await User.find().select('name email role');
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: 'Unable to fetch users' });
  }
};



