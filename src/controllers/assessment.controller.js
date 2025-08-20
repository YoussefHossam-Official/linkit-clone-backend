import Assessment from '../models/Assessment.js';
import { StatusCodes } from 'http-status-codes';

export const list = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.org) filter.org = req.query.org;
    if (req.query.status) filter.status = req.query.status;
    const data = await Assessment.find(filter).lean();
    res.json(data);
  } catch (e) { next(e); }
};

export const create = async (req, res, next) => {
  try {
    const a = await Assessment.create(req.body);
    res.status(StatusCodes.CREATED).json(a);
  } catch (e) { next(e); }
};

export const publish = async (req, res, next) => {
  try {
    const a = await Assessment.findByIdAndUpdate(req.params.id, { status: 'PUBLISHED' }, { new: true });
    res.json(a);
  } catch (e) { next(e); }
};
