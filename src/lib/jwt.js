import jwt from 'jsonwebtoken';

export const signForUser = (user) => {
  return jwt.sign({ sub: user._id, role: user.role, org: user.org }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d'
  });
};
