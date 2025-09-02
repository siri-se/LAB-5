// server.js
const express = require('express');
const cors = require('cors');
require('dotenv').config(); // โหลดค่าจากไฟล์ .env

const app = express();
const PORT = process.env.PORT || 3000; // ใช้ค่า PORT จาก .env หรือ 3000 เป็นค่า default
const APP_NAME = process.env.APP_NAME || 'MyApp';
const helmet = require('helmet'); 
const Joi = require('joi'); // << Import Joi

app.use(helmet()); // << เพิ่มบรรทัดนี้: ใส่เกราะป้องกัน!
app.use(cors());          // เปิด CORS ให้ทุก request
app.use(express.json());  // เผื่อรองรับ JSON body เวลาใช้ POST

// สร้าง Schema สำหรับตรวจสอบข้อมูล user
const userSchema = Joi.object({
    username: Joi.string().alphanum().min(3).max(30).required(),
    password: Joi.string().pattern(new RegExp('^[a-zA-Z0-9]{3,30}$')).required(),
    birth_year: Joi.number().integer().min(1900).max(new Date().getFullYear())
});

// Route สำหรับสร้าง user
app.post('/api/users', (req, res) => {
    const { error, value } = userSchema.validate(req.body);

    if (error) {
        // ถ้าข้อมูลไม่ถูกต้อง ส่ง 400 Bad Request กลับไปพร้อมรายละเอียด
        return res.status(400).json({ message: 'Invalid data', details: error.details });
    }

    // ถ้าข้อมูลถูกต้อง
    console.log('Validated data:', value);
    res.status(201).json({ message: 'User created successfully!', data: value });
});


app.get('/', (req, res) => {
  res.send(`<h1>Hello from ${APP_NAME}!</h1>`);
});


app.get('/api/data', (req, res) => {
  res.json({ message: 'This data is open for everyone!' });
});


app.listen(PORT, () => {
  console.log(`🚀 ${APP_NAME} is running on http://localhost:${PORT}`);
});
