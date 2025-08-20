import Submission from '../models/Submission.js';
import Assessment from '../models/Assessment.js';
import { scoreResponses } from '../lib/scoring.js';
import { StatusCodes } from 'http-status-codes';

export const submit = async (req, res, next) => {
  try {
    const { assessmentId, studentId, schoolId, orgId, responses } = req.body;
    const assessment = await Assessment.findById(assessmentId).lean();
    if (!assessment || assessment.status !== 'PUBLISHED') {
      return res.status(StatusCodes.BAD_REQUEST).json({ message: 'Assessment not published' });
    }
    const { scored, total, max } = scoreResponses(assessment, responses || []);
    const doc = await Submission.findOneAndUpdate(
      { assessment: assessmentId, student: studentId },
      { org: orgId, school: schoolId, assessment: assessmentId, student: studentId, responses: scored, totalScore: total, maxScore: max },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    res.status(StatusCodes.CREATED).json(doc);
  } catch (e) { next(e); }
};

export const list = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.assessment) filter.assessment = req.query.assessment;
    if (req.query.school) filter.school = req.query.school;
    const data = await Submission.find(filter).lean();
    res.json(data);
  } catch (e) { next(e); }
};
