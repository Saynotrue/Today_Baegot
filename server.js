const express = require('express');
const multer = require('multer');
const path = require('path');

const app = express();

// PDF 파일 저장을 위한 디렉토리 설정
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');  // 'uploads' 폴더에 저장
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));  // 파일명에 현재 시간 추가
  }
});

// Multer 설정: 파일 타입 필터링
const upload = multer({
  storage: storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
      cb(null, true);  // PDF 파일만 허용
    } else {
      cb(new Error('Only PDF files are allowed'), false);
    }
  }
});

// 업로드 경로 설정
app.post('/upload', upload.single('pdf'), (req, res) => {
  if (!req.file) {
    return res.status(400).send('No file uploaded');
  }
  res.send(`File uploaded successfully: ${req.file.filename}`);
});

// 서버 시작
app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});
