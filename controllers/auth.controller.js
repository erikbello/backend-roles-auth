const pool = require('../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// FUNCIÓN DE REGISTRO
exports.register = async (req, res) => {
    const { nombre, email, password, rol_id } = req.body;
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const result = await pool.query(
            'INSERT INTO usuarios (nombre, email, password, rol_id) VALUES ($1,$2,$3,$4) RETURNING *',
            [nombre, email, hashedPassword, rol_id]
        );
        res.status(201).json(result.rows[0]); // <--- ESTO RESPONDE A POSTMAN
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// FUNCIÓN DE LOGIN
exports.login = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await pool.query(
            'SELECT u.*, r.nombre as rol FROM usuarios u JOIN roles r ON u.rol_id = r.id WHERE email=$1',
            [email]
        );
        if (user.rows.length === 0) return res.status(400).json({ message: 'Usuario no encontrado' });

        const validPassword = await bcrypt.compare(password, user.rows[0].password);
        if (!validPassword) return res.status(400).json({ message: 'Contraseña incorrecta' });

        const token = jwt.sign(
            { id: user.rows[0].id, rol: user.rows[0].rol },
            process.env.JWT_SECRET,
            { expiresIn: '2h' }
        );
        res.json({ token, rol: user.rows[0].rol });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
