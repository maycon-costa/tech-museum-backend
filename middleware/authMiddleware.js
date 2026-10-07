const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      req.user = decoded;

      next(); 
    } catch (error) {
      res.status(401).json({ message: 'Acesso não autorizado, token inválido ou expirado.' });
    }
  }

  if (!token) {
    res.status(401).json({ message: 'Acesso não autorizado, nenhum token fornecido.' });
  }
};

const memberOnly = (req, res, next) => {
  if (req.user && (req.user.role === 'member' || req.user.role === 'admin')) {
    next();
  } else {
    res.status(403).json({ message: 'Acesso negado. Apenas membros ou admins podem ver estas mensagens.' });
  }
};
module.exports = { protect, memberOnly };