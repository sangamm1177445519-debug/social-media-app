import jwt from 'jsonwebtoken';

const auth = async (req, res, next) => {
  try {
    // 1. Request के header से token निकालें
    const token = req.header('Authorization')?.replace('Bearer ', '');

    if (!token) {
      return res.status(401).json({ message: 'No token, authorization denied' });
    }

    // 2. Token को verify करें (체क करें कि यह सही है या नहीं)
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // 3. Request object में user की ID सेव कर दें ताकि आगे routes में इसका इस्तेमाल हो सके
    req.user = { id: decoded.userId };
    
    next(); // सब सही है, अब आगे बढ़ो
  } catch (err) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};

export default auth;