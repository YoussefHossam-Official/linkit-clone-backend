import User from '../models/User.js';
import { StatusCodes } from 'http-status-codes';

export const me = async (req, res) => {
  res.json({ user: req.user });
};

export const list = async (req, res, next) => {
  try {
    const data = await User.find({ org: req.user.org }, '-passwordHash').lean();
    res.json(data);
  } catch (e) { next(e); }
};

export const create = async (req, res, next) => {
  try {
    const user = new User({ ...req.body });
    await user.setPassword(req.body.password || 'ChangeMe123!');
    await user.save();
    res.status(StatusCodes.CREATED).json({ id: user._id });
  } catch (e) { next(e); }
};
