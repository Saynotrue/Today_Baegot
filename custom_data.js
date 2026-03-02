const mongoose = require('mongoose');

// 시간표 스키마 정의
const timetableSchema = new mongoose.Schema({
  class: String,  // 반
  days: {
    월: [{ subject: String, homework: Boolean, changed: Boolean }],
    화: [{ subject: String, homework: Boolean, changed: Boolean }],
    수: [{ subject: String, homework: Boolean, changed: Boolean }],
    목: [{ subject: String, homework: Boolean, changed: Boolean }],
    금: [{ subject: String, homework: Boolean, changed: Boolean }]
  }
});

// 'custom_timetables' 컬렉션을 사용하도록 설정
const CustomTimetable = mongoose.model('CustomTimetable', timetableSchema, 'custom_timetables');

mongoose
  .connect('mongodb+srv://wiyuchan1021:Baegot1021@bghscomci.9yt7u.mongodb.net/timetable')
  .then(async () => {
    console.log('MongoDB connected');

    // 샘플 데이터
    const sampleData = [
      {
        class: '1-1', days: {
            월: [
                { subject: '통합과학', homework: false, changed: false },
                { subject: '국어', homework: false, changed: false },
                { subject: '정보', homework: false, changed: false },
                { subject: '한국사', homework: false, changed: false },
                { subject: '수학', homework: false, changed: false },
                { subject: '영어', homework: false, changed: false },
                { subject: '체육', homework: false, changed: false }
              ],
              화: [
                { subject: '과학탐구실험', homework: true, changed: false },
                { subject: '과학탐구실험', homework: false, changed: false },
                { subject: '체육', homework: true, changed: false },
                { subject: '진로', homework: false, changed: false }
              ],
              수: [
                { subject: '', homework: false, changed: true },
                { subject: '', homework: false, changed: true },
                { subject: '', homework: false, changed: true },
                { subject: '', homework: false, changed: true },
                { subject: '', homework: false, changed: true },
                { subject: '', homework: false, changed: true },
                { subject: '', homework: false, changed: true },
              ],
              목: [
                { subject: '통합과학', homework: false, changed: false },
                { subject: '통합사회', homework: false, changed: false },
                { subject: '창제', homework: false, changed: false },
                { subject: '정보', homework: false, changed: false },
                { subject: '영어', homework: false, changed: false },
                { subeject: '국어', homework: false, changed: false },
                { subeject: '수학', homework: false, changed: false }
              ],
              금: [
                { subject: '과학탐구실험', homework: true, changed: true },
                { subject: '과학탐구실험', homework: false, changed: true },
                { subject: '체육', homework: true, changed: true },
                { subject: '진로', homework: false, changed: true },
                { subject: '', homework: false, changed: true },
                { subject: '', homework: false, changed: true },
                { subject: '', homework: false, changed: true }
              ]
        }
      }
    ];

    // 기존 데이터 삭제 후 새 데이터 삽입
    await CustomTimetable.deleteMany(); // 기존 데이터 삭제
    await CustomTimetable.insertMany(sampleData);
    console.log('Sample data inserted into custom_timetables');

    process.exit();
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
  });
