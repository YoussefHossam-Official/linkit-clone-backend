import User from '../models/User.js';
import Org from '../models/Org.js';
import School from '../models/School.js';
import { signForUser } from '../lib/jwt.js';
import { StatusCodes } from 'http-status-codes';

export const register = async (req, res, next) => {
  try {
    const { orgName, schoolName, email, name, password } = req.body;
    let org = await Org.findOne({ name: orgName });
    if (!org) org = await Org.create({ name: orgName, code: orgName.toLowerCase().replace(/\s+/g, '-') });
    let school = await School.findOne({ org: org._id, name: schoolName });
    if (!school) school = await School.create({ org: org._id, name: schoolName, code: schoolName.toLowerCase().replace(/\s+/g, '-') });
    const exists = await User.findOne({ email });
    if (exists) return res.status(StatusCodes.CONFLICT).json({ message: 'Email already used' });
    const user = new User({ org: org._id, school: school._id, email, name, role: 'ADMIN', passwordHash: 'x' });
    await user.setPassword(password);
    await user.save();
    const token = signForUser(user);
    res.status(StatusCodes.CREATED).json({ token, user: { id: user._id, email, name, role: user.role } });
  } catch (e) { next(e); }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(StatusCodes.UNAUTHORIZED).json({ message: 'Invalid credentials' });
    const ok = await user.validatePassword(password);
    if (!ok) return res.status(StatusCodes.UNAUTHORIZED).json({ message: 'Invalid credentials' });
    const token = signForUser(user);
    res.json({ token, user: { id: user._id, email: user.email, name: user.name, role: user.role } });
  } catch (e) { next(e); }
};
