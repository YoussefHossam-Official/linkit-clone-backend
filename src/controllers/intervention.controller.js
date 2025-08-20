import Intervention from '../models/Intervention.js';
import Submission from '../models/Submission.js';
import { StatusCodes } from 'http-status-codes';

export const create = async (req, res, next) => {
  try {
    const doc = await Intervention.create({ ...req.body, createdBy: req.user._id });
    res.status(StatusCodes.CREATED).json(doc);
  } catch (e) { next(e); }
};

export const list = async (req, res, next) => {
  try {
    const filter = { org: req.user.org };
    if (req.query.school) filter.school = req.query.school;
    if (req.query.status) filter.status = req.query.status;
    const data = await Intervention.find(filter).lean();
    res.json(data);
  } catch (e) { next(e); }
};

export const autoCreateForAssessment = async (req, res, next) => {
  try {
    const { assessmentId, threshold = 0.6, title = 'Auto Intervention', plan = 'Small-group reteach' } = req.body;
    const pipeline = [
      { $match: { assessment: assessmentId } },
      { $project: { student: 1, school:1, org:1, pct: { $cond: [{ $eq: ['$maxScore', 0] }, 0, { $divide: ['$totalScore', '$maxScore'] }] } } },
      { $match: { pct: { $lt: Number(threshold) } } }
    ];
    const lows = await Submission.aggregate(pipeline);
    const created = [];
    for (const s of lows) {
      const doc = await Intervention.create({
        org: s.org, school: s.school, student: s.student,
        title, plan, threshold, status: 'TODO', createdBy: req.user._id
      });
      created.push(doc);
    }
    res.status(StatusCodes.CREATED).json({ created: created.length });
  } catch (e) { next(e); }
};
