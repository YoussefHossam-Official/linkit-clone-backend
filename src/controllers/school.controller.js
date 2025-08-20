import School from '../models/School.js';
import { StatusCodes } from 'http-status-codes';

export const list = async (req, res, next) => {
  try {
    const { orgId } = req.query;
    const filter = orgId ? { org: orgId } : {};
    const data = await School.find(filter).lean();
    res.json(data);
  } catch (e) { next(e); }
};

export const create = async (req, res, next) => {
  try {
    const s = await School.create(req.body);
    res.status(StatusCodes.CREATED).json(s);
  } catch (e) { next(e); }
};
