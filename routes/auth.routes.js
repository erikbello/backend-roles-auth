const router = require('express').Router();
const controller = require('../controllers/auth.controller');

router.post('/register', controller.register);
router.post('/login', controller.login);

// ¡ESTA LÍNEA ES LA QUE FALTA!
module.exports = router; 
