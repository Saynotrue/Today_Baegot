const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const fs = require('fs');
const multer = require('multer');
const session = require('express-session');
const axios = require('axios');
const xml2js = require('xml2js');
const moment = require('moment');
const bcrypt = require('bcryptjs');
const app = express();
const cookieParser = require('cookie-parser');
app.use(cookieParser());

// MongoDB 연결
mongoose.connect('mongodb+srv://wiyuchan1021:Baegot1021@bghscomci.9yt7u.mongodb.net/timetable')

// Timetable 모델 정의
const timetableSchema = new mongoose.Schema({
  class: String,
  days: {
    월: [{ subject: String, homework: Boolean, changed: Boolean }],
    화: [{ subject: String, homework: Boolean, changed: Boolean }],
    수: [{ subject: String, homework: Boolean, changed: Boolean }],
    목: [{ subject: String, homework: Boolean, changed: Boolean }],
    금: [{ subject: String, homework: Boolean, changed: Boolean }]
  }
});

const Timetable = mongoose.model('Timetable', timetableSchema, 'timetables');

// User 모델 정의 (회원가입용)
const userSchema = new mongoose.Schema({
  studentId: { type: String, required: true, unique: true },
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true }
});

const User = mongoose.model('User', userSchema, 'users');

// custom_timetables 모델 정의
const customTimetableSchema = new mongoose.Schema({
  class: String,
  days: {
    월: [{ subject: String, homework: Boolean, changed: Boolean }],
    화: [{ subject: String, homework: Boolean, changed: Boolean }],
    수: [{ subject: String, homework: Boolean, changed: Boolean }],
    목: [{ subject: String, homework: Boolean, changed: Boolean }],
    금: [{ subject: String, homework: Boolean, changed: Boolean }]
  }
});

// 'custom_timetables' 컬렉션에 연결
const CustomTimetable = mongoose.model('CustomTimetable', customTimetableSchema, 'custom_timetables');

module.exports = CustomTimetable;

// EJS 설정
app.set('view engine', 'ejs');
app.set('views', 'views');

// 정적 파일 제공
app.use(express.static('public'));

// JSON 데이터 및 URL 파라미터 처리
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 세션 설정
app.use(session({
  secret: 'yourSecretKey',
  resave: false,
  saveUninitialized: true
}));

// 파일 업로드 폴더 확인 및 생성
const homeworkDir = path.join(__dirname, 'public', 'homework');
if (!fs.existsSync(homeworkDir)) {
  fs.mkdirSync(homeworkDir, { recursive: true });
}

// 파일 업로드 설정
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, homeworkDir);
  },
  filename: (req, file, cb) => {
    const { subject } = req.body;
    if (!subject || subject.trim() === '') {
      return cb(new Error('교과목명이 누락되었습니다.'));
    }

    const decodedSubject = decodeURIComponent(subject.trim());
    const fileName = `${decodedSubject}.png`;
    cb(null, fileName);
  }
});

const upload = multer({ storage: storage });

// 로그인 상태 체크 미들웨어
function isAuthenticated(req, res, next) {
  if (!req.session.user) {
    return res.send(`
      <script>
        alert('로그인 후 접근 가능합니다.');
        window.location.href = '/login';
      </script>
    `);
  }
  next();
}

// 회원가입 페이지
app.get('/signup', (req, res) => {
  res.render('signup');
});

app.post('/signup', async (req, res) => {

  const { studentid, username, password, 'confirm-password': confirmPassword, studentidChecked, usernameChecked } = req.body;

  // 중복 확인 체크 여부 확인
  if (studentidChecked !== 'true' || usernameChecked !== 'true') {
    return res.redirect('/signup?error=중복 확인을 완료해주세요.');
  }

  // 필수 입력값 체크
  if (!studentid || !username || !password || !confirmPassword) {
    return res.redirect('/signup?error=모든 정보를 입력해주세요');
  }

  // 비밀번호 확인
  if (password !== confirmPassword) {
    return res.redirect('/signup?error=비밀번호가 일치하지 않습니다');
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      studentId: studentid,
      username,
      password: hashedPassword
    });

    await newUser.save();
    res.redirect('/login');
  } catch (error) {
    res.redirect('/signup?error=회원가입 중 오류가 발생했습니다');
  }
});

// 로그인 페이지
app.get('/login', (req, res) => {
  res.render('login');
});

// 로그인 처리
app.post('/login', async (req, res) => {
  const { username, password, 'remember-me': rememberMe } = req.body;

  const user = await User.findOne({ username });

  if (user && await bcrypt.compare(password, user.password)) {
    const token = jwt.sign(
      { username },
      'yourSecretKey',
      { expiresIn: rememberMe ? '7d' : '1d' } // 7일 또는 1일 만료
    );

    // 세션에 user 정보 저장
    req.session.user = {
      username: user.username,
      studentId: user.studentId // studentId 저장
    };

    res.cookie('authToken', token, {
      httpOnly: false, // 클라이언트에서 접근 불가
      secure: process.env.NODE_ENV === 'production', // HTTPS에서만 전송
      maxAge: rememberMe ? 7 * 24 * 60 * 60 * 1000 : 24 * 60 * 60 * 1000 // 7일 또는 1일
    });

    return res.redirect('/');
  } else {
    return res.redirect('/login?error=아이디 또는 비밀번호가 틀렸습니다.');
  }
});

//로그아웃 처리
app.get('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).send('로그아웃 중 문제가 발생했습니다.');
    }
    res.clearCookie('authToken'); // 쿠키 삭제
    res.redirect('/'); // 로그아웃 후 메인 페이지로 리다이렉트
  });
});

// 급식 정보 제공
app.get('/meals', async (req, res) => {
  const dateParam = req.query.date ? moment(req.query.date, 'YYYY-MM-DD') : moment();
  const today = dateParam.format('YYYYMMDD'); // API에 필요한 날짜 포맷 (YYYYMMDD)

  const url = `https://open.neis.go.kr/hub/mealServiceDietInfo?ATPT_OFCDC_SC_CODE=J10&SD_SCHUL_CODE=7531246&MLSV_YMD=${today}`;

  try {
    const response = await axios.get(url);
    const xmlData = response.data;
    const parser = new xml2js.Parser({ explicitArray: false });
    const result = await parser.parseStringPromise(xmlData);

    let meals = [];
    if (result.mealServiceDietInfo && result.mealServiceDietInfo.row) {
      if (Array.isArray(result.mealServiceDietInfo.row)) {
        meals = result.mealServiceDietInfo.row.map(item => item.DDISH_NM);
      } else {
        meals = [result.mealServiceDietInfo.row.DDISH_NM];
      }
    }

    if (req.headers.accept.includes('text/html')) {
      res.render('meals', { meals, user: req.session.user, currentDate: dateParam.format('YYYY-MM-DD') });
    } else {
      res.json({ meals });
    }
  } catch (error) {
    res.status(500).json({ error: '급식 데이터를 가져오는 중 문제가 발생했습니다.' });
  }
});

// 로그인 상태 확인 (세션 기반)
app.get('/upload', (req, res) => {
  if (!req.session.user) {
    return res.send(`
      <script>
        alert('로그인 후 접근 가능합니다.');
        window.location.href = '/login';
      </script>
    `);
  }

  res.render('upload');
});

//업로드 로그 파일 경로 선언
const logFilePath = path.join(__dirname, 'public', 'upload.log');

//업로드 로그 파일 작성 함수 선언
const logUpload = (username, studentId, filename) => {
  const timestamp = moment().format('YYYY-MM-DD HH:mm:ss');
  const logEntry = `[${timestamp}] ${username} (${studentId}) uploaded: ${filename}\n`;

  fs.appendFile(logFilePath, logEntry, (err) => {
    if (err) console.error('로그 기록 중 오류 발생:', err);
  });
};

app.post('/upload', isAuthenticated, upload.single('file'), (req, res) => {
  if (req.file) {
    const { username, studentId } = req.session.user;
    logUpload(username, studentId, req.file.filename);

    return res.send(`
      <script>
        alert('파일 업로드 성공!');
        window.location.href = '/';
      </script>
    `);
  } else {
    return res.send(`
      <script>
        alert('파일 업로드 실패: 파일이 선택되지 않았습니다.');
        window.location.href = '/upload';
      </script>
    `);
  }
});

// 파일 업로드 처리 (POST)
app.post('/upload', isAuthenticated, upload.single('file'), (req, res) => {
  if (req.file) {
    res.send(`
      <script>
        alert('파일 업로드 성공!');
        window.location.href = '/';
      </script>
    `);
  } else {
    res.send(`
      <script>
        alert('파일 업로드 실패: 파일이 선택되지 않았습니다.');
        window.location.href = '/upload';
      </script>
    `);
  }
});

// 반 필터링 및 시간표 API
app.get('/api/timetable', async (req, res) => {
  const { class: classFilter } = req.query;
  try {
    let timetables;

    if (classFilter) {
      timetables = await Timetable.find({ class: classFilter });
    } else {
      timetables = await Timetable.find();
    }

    if (timetables.length === 0) {
      return res.status(404).json({ message: 'No timetables found for the specified class' });
    }

    res.json(timetables);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching timetable', error: err });
  }
});

// 메인 페이지
app.get('/', async (req, res) => {
  const selectedClass = req.query.class || '';
  const user = req.session.user;
  let studentClass = '';

  if (user) {
    const studentId = user.studentId;
    const grade = studentId.charAt(0);
    let classNum = parseInt(studentId.slice(1, 3), 10);
    studentClass = `${grade}-${classNum}`;
  }

  let selectedClassFinal = selectedClass;
  if (!selectedClass && user && user.studentId) {
    const studentId = user.studentId;
    const grade = studentId.charAt(0);
    let classNum = parseInt(studentId.slice(1, 3), 10);
    selectedClassFinal = `${grade}-${classNum}`;
  }

  try {
    const timetables = await Timetable.find();
    const classes = await Timetable.distinct('class');

    const filteredTimetable = selectedClassFinal
      ? timetables.filter(item => item.class === selectedClassFinal)
      : timetables;

    // customTimetable이 이미 존재한다고 했으니 DB에서 가져오는 로직이 필요할 수도 있음
    const customTimetable = await CustomTimetable.find({ class: selectedClassFinal });

    res.render('index', { 
      timetable: filteredTimetable, 
      selectedClass: selectedClassFinal, 
      classes, 
      user: req.session.user,
      customTimetable // 기존 데이터 활용
    });
  } catch (err) {
    console.error('Error fetching timetable:', err);
    res.status(500).json({ message: 'Error fetching timetable', error: err });
  }
});


// 수행평가 안내지 파일 존재 여부 확인 라우트
app.get('/homework/:subject', (req, res) => {
  const subject = req.params.subject;
  const filePath = path.join(homeworkDir, `${subject}.png`);

  fs.access(filePath, fs.constants.F_OK, (err) => {
    if (err) {
      res.send(`
      <script>
        alert('파일이 존재하지 않습니다.');
        window.location.href = '/upload';
      </script>
    `);
    }
    res.sendFile(filePath);
  });
});

// 서버 포트 설정
const port = process.env.PORT || 3000;
app.set('port', port);

module.exports = app;

// 학번 중복 확인 라우트
app.get('/check-studentid', async (req, res) => {
  const { studentid } = req.query;

  // 학번이 '0'인 경우 항상 사용 가능하다고 응답
  if (studentid === '0') {
    return res.json({ exists: false });
  }

  // 사용자가 입력한 학번으로 데이터베이스에서 검색
  const student = await User.findOne({ studentId: studentid });

  if (student) {
    // 학번이 이미 존재하면
    return res.json({ exists: true });
  } else {
    // 학번이 없으면
    return res.json({ exists: false });
  }
});

// 아이디 중복 확인 라우트
app.get('/check-username', async (req, res) => {
  const { username } = req.query;

  // 사용자가 입력한 아이디로 데이터베이스에서 검색
  const user = await User.findOne({ username });

  if (user) {
    // 아이디가 이미 존재하면
    return res.json({ exists: true });
  } else {
    // 아이디가 없으면
    return res.json({ exists: false });
  }
});

const jwt = require('jsonwebtoken');

// 인증 미들웨어
function isAuthenticated(req, res, next) {
  const token = req.cookies.authToken;

  if (!token) {
    return res.send(`
      <script>
        alert('로그인 후 접근 가능합니다.');
        window.location.href = '/login';
      </script>
    `);
  }

  jwt.verify(token, 'yourSecretKey', (err, decoded) => {
    if (err) {
      return res.redirect('/login?error=토큰 검증 중 문제가 발생했습니다.');
    }

    req.user = decoded; // 토큰에서 디코딩한 사용자 정보를 req.user에 저장
    next();
  });
}


