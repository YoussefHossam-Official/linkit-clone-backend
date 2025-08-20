export const scoreResponses = (assessment, responses) => {
  const itemMap = new Map(assessment.items.map(i => [i.itemId, i]));
  let total = 0, max = 0;
  const scored = responses.map(r => {
    const item = itemMap.get(r.itemId);
    if (!item) return { ...r, score: 0, maxPoints: 0 };
    const maxPoints = item.points || 1;
    max += maxPoints;
    let score = 0;
    if (item.type === 'MCQ') {
      score = r.response === item.answer ? maxPoints : 0;
    } else if (item.type === 'NUMERIC') {
      score = Number(r.response) === Number(item.answer) ? maxPoints : 0;
    } else {
      // OPEN (rubric not implemented) -> 0
      score = 0;
    }
    total += score;
    return { ...r, score, maxPoints, standardCode: item.standardCode };
  });
  return { scored, total, max };
};
