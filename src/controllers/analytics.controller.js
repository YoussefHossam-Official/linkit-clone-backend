import Submission from '../models/Submission.js';

export const proficiencyByStandard = async (req, res, next) => {
  try {
    const { assessmentId } = req.query;
    const pipeline = [
      { $match: { assessment: assessmentId } },
      { $unwind: '$responses' },
      { $group: {
        _id: '$responses.standardCode',
        avgPct: { $avg: { $divide: ['$responses.score', '$responses.maxPoints'] } },
        count: { $sum: 1 }
      }},
      { $project: { standard: '$_id', avgPct: 1, count: 1, _id: 0 } }
    ];
    const data = await Submission.aggregate(pipeline);
    res.json(data);
  } catch (e) { next(e); }
};

export const studentGrowth = async (req, res, next) => {
  try {
    const { studentId } = req.query;
    const pipeline = [
      { $match: { student: studentId } },
      { $project: { createdAt: 1, pct: { $cond: [{ $eq: ['$maxScore', 0] }, 0, { $divide: ['$totalScore', '$maxScore'] }] } } },
      { $sort: { createdAt: 1 } }
    ];
    const data = await Submission.aggregate(pipeline);
    res.json(data);
  } catch (e) { next(e); }
};
