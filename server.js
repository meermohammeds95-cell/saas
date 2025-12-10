//install the neccessary dependencies express bcryptjs and cookie-parser
const express = require('express');
const bcrypt = require('bcryptjs');
const cookieParser = require('cookie-parser');
const app = express();

app.use(express.json());
app.use(cookieParser());
const PORT = process.env.PORT || 3000;

// POST /dashboard-login 
app.post('/dashboard-login', async (req, res) => {
    try {
    const { username, password } = req.body;

    //validate username
    if (!username || typeof username !== 'string' || username.trim() === '') {
        return res.status(400).json({ error: 'Invalid username' });
    }
    //validate password
    if (!password || typeof password !== 'string' || password.length < 6) {
        return res.status(400).json({ error: 'Invalid password. Password must be at least 6 characters long.' });
    }

    //Hashes the password using bcryptjs with 12 salt rounds
    const hashedPassword = await bcrypt.hash(password, 12);
    console.log(`Username: ${username}, Hashed Password: ${hashedPassword}`);

    //set a cookie named dashboard_admin
    res.cookie('dashboard_admin', 'true', { 
        httpOnly: true, 
        secure: true, 
        maxAge : 1800000,
        sameSite: 'Strict',
     });

    //send response format which includes success message and username
    res.status(200).json({ 
        success: true,
        message: 'Admin authenticated successfully', 
        username: username 
    });
    } catch (error) {
        console.error('Error during login:', error);
        res.status(500).json({ error: 'Internal server error' });
    }

});
//start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

