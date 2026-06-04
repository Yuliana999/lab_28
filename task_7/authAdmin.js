// middleware для перевірки ролі адміністратора
// використовується після middleware auth.js
const authAdmin = (req, res, next) => {
  // req.user вже заповнений після auth middleware
  if (!req.user) {
    return res.status(401).json({ message: 'Необхідна авторизація' });
  }

  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Доступ заборонено. Необхідні права адміністратора' });
  }

  next();
};

module.exports = authAdmin;
