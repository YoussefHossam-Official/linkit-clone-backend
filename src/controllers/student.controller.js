import Student from '../models/Student.js';
import { StatusCodes } from 'http-status-codes';

export const list = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.school) filter.school = req.query.school;
    if (req.query.org) filter.org = req.query.org;
    const data = await Student.find(filter).lean();
    res.json(data);
  } catch (e) { next(e); }
};

export const create = async (req, res, next) => {
  try {
    const s = await Student.create(req.body);
    res.status(StatusCodes.CREATED).json(s);
  } catch (e) { next(e); }
};
