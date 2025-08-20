import Org from '../models/Org.js';
import { StatusCodes } from 'http-status-codes';

export const list = async (req, res, next) => {
  try {
    const data = await Org.find().lean();
    res.json(data);
  } catch (e) { next(e); }
};

export const create = async (req, res, next) => {
  try {
    const org = await Org.create(req.body);
    res.status(StatusCodes.CREATED).json(org);
  } catch (e) { next(e); }
};
