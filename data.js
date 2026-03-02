const mongoose = require('mongoose');

// 시간표 스키마 정의
const timetableSchema = new mongoose.Schema({
  class: String,  // 반
  days: {
    월: [
      { subject: String, homework: Boolean, changed: Boolean }
    ],
    화: [
      { subject: String, homework: Boolean, changed: Boolean }
    ],
    수: [
      { subject: String, homework: Boolean, changed: Boolean }
    ],
    목: [
      { subject: String, homework: Boolean, changed: Boolean }
    ],
    금: [
      { subject: String, homework: Boolean, changed: Boolean }
    ]
  }
});

// 모델 생성
const Timetable = mongoose.model('Timetable', timetableSchema);

// MongoDB 연결
mongoose
  .connect('mongodb+srv://wiyuchan1021:Baegot1021@bghscomci.9yt7u.mongodb.net/timetable')
  .then(async () => {
    console.log('MongoDB connected');

    // 샘플 데이터 (1학년 ~ 3학년)
    const sampleData = [
      // 1학년
      {
        class: '1-1', days: {
          월: [
            { subject: '기술가정', homework: false, changed: false },
            { subject: '통합과학', homework: false, changed: false },
            { subject: '수학', homework: false, changed: false },
            { subject: '한국사', homework: false, changed: false },
            { subject: '통합사회', homework: false, changed: false },
            { subject: '국어', homework: false, changed: false },
            { subject: '영어', homework: false, changed: false }
          ],
          화: [
            { subject: '수학', homework: false, changed: false },
            { subject: '체육', homework: false, changed: false },
            { subject: '통합사회', homework: false, changed: false },
            { subject: '영어', homework: false, changed: false },
            { subject: '과학탐구실험', homework: false, changed: false },
            { subject: '통합과학', homework: false, changed: false }
          ],
          수: [
            { subject: '체육', homework: false, changed: false },
            { subject: '통합사회', homework: false, changed: false },
            { subject: '기술가정', homework: false, changed: false },
            { subject: '진로', homework: false, changed: false },
            { subject: '수학', homework: false, changed: false },
            { subject: '국어', homework: false, changed: false },
            { subject: '통합과학', homework: false, changed: false }
          ],
          목: [
            { subject: '국어', homework: false, changed: false },
            { subject: '통합과학', homework: false, changed: false },
            { subject: '통합사회', homework: false, changed: false },
            { subject: '영어', homework: false, changed: false },
            { subject: '기술가정', homework: false, changed: false },
            { subject: '한국사', homework: false, changed: false }
          ],
          금: [
            { subject: '국어', homework: false, changed: false },
            { subject: '한국사', homework: false, changed: false },
            { subject: '수학', homework: false, changed: false },
            { subject: '영어', homework: false, changed: false },
            { subject: '창체', homework: false, changed: false },
            { subject: '창체', homework: false, changed: false }
          ]
        }
      },
      {
        class: '1-2', days: {
          월: [
            { subject: '수학', homework: false, changed: false },
            { subject: '영어', homework: false, changed: false },
            { subject: '기술가정', homework: false, changed: false },
            { subject: '국어', homework: false, changed: false },
            { subject: '과학탐구실험', homework: false, changed: false },
            { subject: '통합과학', homework: false, changed: false },
            { subject: '한국사', homework: false, changed: false }
          ],
          화: [
            { subject: '통합과학', homework: false, changed: false },
            { subject: '진로', homework: false, changed: false },
            { subject: '체육', homework: false, changed: false },
            { subject: '국어', homework: false, changed: false },
            { subject: '기술가정', homework: false, changed: false },
            { subject: '통합사회', homework: false, changed: false }
          ],
          수: [
            { subject: '통합사회', homework: false, changed: false },
            { subject: '한국사', homework: false, changed: false },
            { subject: '체육', homework: false, changed: false },
            { subject: '영어', homework: false, changed: false },
            { subject: '국어', homework: false, changed: false },
            { subject: '기술가정', homework: false, changed: false },
            { subject: '수학', homework: false, changed: false }
          ],
          목: [
            { subject: '통합과학', homework: false, changed: false },
            { subject: '한국사', homework: false, changed: false },
            { subject: '영어', homework: false, changed: false },
            { subject: '수학', homework: false, changed: false },
            { subject: '국어', homework: false, changed: false },
            { subject: '통합사회', homework: false, changed: false }
          ],
          금: [
            { subject: '영어', homework: false, changed: false },
            { subject: '통합과학', homework: false, changed: false },
            { subject: '통합사회', homework: false, changed: false },
            { subject: '수학', homework: false, changed: false },
            { subject: '창체', homework: false, changed: false },
            { subject: '창체', homework: false, changed: false }
          ]
        }
      },
      {
        class: '1-3', days: {
          월: [
            { subject: '통합과학', homework: false, changed: false },
            { subject: '한국사', homework: false, changed: false },
            { subject: '국어', homework: false, changed: false },
            { subject: '통합사회', homework: false, changed: false },
            { subject: '진로', homework: false, changed: false },
            { subject: '영어', homework: false, changed: false },
            { subject: '수학', homework: false, changed: false }
          ],
          화: [
            { subject: '한국사', homework: false, changed: false },
            { subject: '영어', homework: false, changed: false },
            { subject: '기술가정', homework: false, changed: false },
            { subject: '수학', homework: false, changed: false },
            { subject: '국어', homework: false, changed: false },
            { subject: '체육', homework: false, changed: false }
          ],
          수: [
            { subject: '수학', homework: false, changed: false },
            { subject: '국어', homework: false, changed: false },
            { subject: '통합과학', homework: false, changed: false },
            { subject: '과학탐구실험', homework: false, changed: false },
            { subject: '통합사회', homework: false, changed: false },
            { subject: '한국사', homework: false, changed: false },
            { subject: '영어', homework: false, changed: false }
          ],
          목: [
            { subject: '체육', homework: false, changed: false },
            { subject: '통합사회', homework: false, changed: false },
            { subject: '기술가정', homework: false, changed: false },
            { subject: '통합과학', homework: false, changed: false },
            { subject: '수학', homework: false, changed: false },
            { subject: '영어', homework: false, changed: false }
          ],
          금: [
            { subject: '통합사회', homework: false, changed: false },
            { subject: '기술가정', homework: false, changed: false },
            { subject: '통합과학', homework: false, changed: false },
            { subject: '국어', homework: false, changed: false },
            { subject: '창체', homework: false, changed: false },
            { subject: '창체', homework: false, changed: false }
          ]
        }
      },
      {
        class: '1-4', days: {
          월: [
            { subject: '국어', homework: false, changed: false },
            { subject: '진로', homework: false, changed: false },
            { subject: '영어', homework: false, changed: false },
            { subject: '통합과학', homework: false, changed: false },
            { subject: '수학', homework: false, changed: false },
            { subject: '한국사', homework: false, changed: false },
            { subject: '통합사회', homework: false, changed: false }
          ],
          화: [
            { subject: '기술가정', homework: false, changed: false },
            { subject: '국어', homework: false, changed: false },
            { subject: '통합과학', homework: false, changed: false },
            { subject: '통합사회', homework: false, changed: false },
            { subject: '한국사', homework: false, changed: false },
            { subject: '영어', homework: false, changed: false }
          ],
          수: [
            { subject: '기술가정', homework: false, changed: false },
            { subject: '영어', homework: false, changed: false },
            { subject: '국어', homework: false, changed: false },
            { subject: '수학', homework: false, changed: false },
            { subject: '통합과학', homework: false, changed: false },
            { subject: '과학탐구실험', homework: false, changed: false },
            { subject: '통합사회', homework: false, changed: false }
          ],
          목: [
            { subject: '영어', homework: false, changed: false },
            { subject: '수학', homework: false, changed: false },
            { subject: '체육', homework: false, changed: false },
            { subject: '국어', homework: false, changed: false },
            { subject: '통합사회', homework: false, changed: false },
            { subject: '기술가정', homework: false, changed: false }
          ],
          금: [
            { subject: '수학', homework: false, changed: false },
            { subject: '통과', homework: false, changed: false },
            { subject: '체육', homework: false, changed: false },
            { subject: '한국사', homework: false, changed: false },
            { subject: '창체', homework: false, changed: false },
            { subject: '창체', homework: false, changed: false }
          ]
        }
      },
      {
        class: '1-5', days: {
          월: [
            { subject: '통합사회', homework: false, changed: false },
            { subject: '국어', homework: false, changed: false },
            { subject: '수학', homework: false, changed: false },
            { subject: '기술가정', homework: false, changed: false },
            { subject: '영어', homework: false, changed: false },
            { subject: '체육', homework: false, changed: false },
            { subject: '통합과학', homework: false, changed: false }
          ],
          화: [
            { subject: '통합사회', homework: false, changed: false },
            { subject: '한국사', homework: false, changed: false },
            { subject: '국어', homework: false, changed: false },
            { subject: '수학', homework: false, changed: false },
            { subject: '통합과학', homework: false, changed: false },
            { subject: '영어', homework: false, changed: false }
          ],
          수: [
            { subject: '국어', homework: false, changed: false },
            { subject: '통합사회', homework: false, changed: false },
            { subject: '진로', homework: false, changed: false },
            { subject: '기술가정', homework: false, changed: false },
            { subject: '영어', homework: false, changed: false },
            { subject: '수학', homework: false, changed: false },
            { subject: '체육', homework: false, changed: false }
          ],
          목: [
            { subject: '통합사회', homework: false, changed: false },
            { subject: '한국사', homework: false, changed: false },
            { subject: '과학탐구실험', homework: false, changed: false },
            { subject: '통합과학', homework: false, changed: false },
            { subject: '영어', homework: false, changed: false },
            { subject: '국어', homework: false, changed: false }
          ],
          금: [
            { subject: '한국사', homework: false, changed: false },
            { subject: '수학', homework: false, changed: false },
            { subject: '기술가정', homework: false, changed: false },
            { subject: '통합과학', homework: false, changed: false },
            { subject: '창체', homework: false, changed: false },
            { subject: '창체', homework: false, changed: false }
          ]
        }
      },
      {
        class: '1-6', days: {
          월: [
            { subject: '수학', homework: false, changed: false },
            { subject: '통합사회', homework: false, changed: false },
            { subject: '영어', homework: false, changed: false },
            { subject: '한국사', homework: false, changed: false },
            { subject: '정보', homework: false, changed: false },
            { subject: '국어', homework: false, changed: false },
            { subject: '통합과학', homework: false, changed: false }
          ],
          화: [
            { subject: '통합사회', homework: false, changed: false },
            { subject: '영어', homework: false, changed: false },
            { subject: '통합과학', homework: false, changed: false },
            { subject: '수학', homework: false, changed: false },
            { subject: '체육', homework: false, changed: false },
            { subject: '정보', homework: false, changed: false }
          ],
          수: [
            { subject: '영어', homework: false, changed: false },
            { subject: '국어', homework: false, changed: false },
            { subject: '통합과학', homework: false, changed: false },
            { subject: '수학', homework: false, changed: false },
            { subject: '한국사', homework: false, changed: false },
            { subject: '통합사회', homework: false, changed: false },
            { subject: '정보', homework: false, changed: false }
          ],
          목: [
            { subject: '영어', homework: false, changed: false },
            { subject: '국어', homework: false, changed: false },
            { subject: '수학', homework: false, changed: false },
            { subject: '진로', homework: false, changed: false },
            { subject: '체육', homework: false, changed: false },
            { subject: '한국사', homework: false, changed: false }
          ],
          금: [
            { subject: '통합사회', homework: false, changed: false },
            { subject: '국어', homework: false, changed: false },
            { subject: '통합과학', homework: false, changed: false },
            { subject: '과학탐구실험', homework: false, changed: false },
            { subject: '창체', homework: false, changed: false },
            { subject: '창체', homework: false, changed: false }
          ]
        }
      },
      {
        class: '1-7', days: {
          월: [
            { subject: '수학', homework: false, changed: false },
            { subject: '정보', homework: false, changed: false },
            { subject: '통합사회', homework: false, changed: false },
            { subject: '영어', homework: false, changed: false },
            { subject: '국어', homework: false, changed: false },
            { subject: '진로', homework: false, changed: false },
            { subject: '한국사', homework: false, changed: false }
          ],
          화: [
            { subject: '한국사', homework: false, changed: false },
            { subject: '국어', homework: false, changed: false },
            { subject: '수학', homework: false, changed: false },
            { subject: '영어', homework: false, changed: false },
            { subject: '통합과학', homework: false, changed: false },
            { subject: '통합사회', homework: false, changed: false }
          ],
          수: [
            { subject: '수학', homework: false, changed: false },
            { subject: '한국사', homework: false, changed: false },
            { subject: '통합사회', homework: false, changed: false },
            { subject: '국어', homework: false, changed: false },
            { subject: '통합과학', homework: false, changed: false },
            { subject: '과학탐구실험', homework: false, changed: false },
            { subject: '영어', homework: false, changed: false }
          ],
          목: [
            { subject: '통합사회', homework: false, changed: false },
            { subject: '국어', homework: false, changed: false },
            { subject: '수학', homework: false, changed: false },
            { subject: '정보', homework: false, changed: false },
            { subject: '통합과학', homework: false, changed: false },
            { subject: '체육', homework: false, changed: false }
          ],
          금: [
            { subject: '통합과학', homework: false, changed: false },
            { subject: '체육', homework: false, changed: false },
            { subject: '영어', homework: false, changed: false },
            { subject: '정보', homework: false, changed: false },
            { subject: '창체', homework: false, changed: false },
            { subject: '창체', homework: false, changed: false }
          ]
        }
      },
      {
        class: '1-8', days: {
          월: [
            { subject: '영어', homework: false, changed: false },
            { subject: '국어', homework: false, changed: false },
            { subject: '통합과학', homework: false, changed: false },
            { subject: '과학탐구실험', homework: false, changed: false },
            { subject: '수학', homework: false, changed: false },
            { subject: '통합사회', homework: false, changed: false },
            { subject: '한국사', homework: false, changed: false }
          ],
          화: [
            { subject: '정보', homework: false, changed: false },
            { subject: '한국사', homework: false, changed: false },
            { subject: '국어', homework: false, changed: false },
            { subject: '체육', homework: false, changed: false },
            { subject: '영어', homework: false, changed: false },
            { subject: '수학', homework: false, changed: false }
          ],
          수: [
            { subject: '통합사회', homework: false, changed: false },
            { subject: '국어', homework: false, changed: false },
            { subject: '한국사', homework: false, changed: false },
            { subject: '정보', homework: false, changed: false },
            { subject: '영어', homework: false, changed: false },
            { subject: '수학', homework: false, changed: false },
            { subject: '통합과학', homework: false, changed: false }
          ],
          목: [
            { subject: '정보', homework: false, changed: false },
            { subject: '통합사회', homework: false, changed: false },
            { subject: '영어', homework: false, changed: false },
            { subject: '체육', homework: false, changed: false },
            { subject: '수학', homework: false, changed: false },
            { subject: '통합과학', homework: false, changed: false }
          ],
          금: [
            { subject: '국어', homework: false, changed: false },
            { subject: '통합사회', homework: false, changed: false },
            { subject: '통합과학', homework: false, changed: false },
            { subject: '진로', homework: false, changed: false },
            { subject: '창체', homework: false, changed: false },
            { subject: '창체', homework: false, changed: false }
          ]
        }
      },
      {
        class: '1-9', days: {
          월: [
            { subject: '국어', homework: false, changed: false },
            { subject: '한국사', homework: false, changed: false },
            { subject: '통합사회', homework: false, changed: false },
            { subject: '체육', homework: false, changed: false },
            { subject: '과학탐구실험', homework: false, changed: false },
            { subject: '통합과학', homework: false, changed: false },
            { subject: '영어', homework: false, changed: false }
          ],
          화: [
            { subject: '수학', homework: false, changed: false },
            { subject: '영어', homework: false, changed: false },
            { subject: '통합과학', homework: false, changed: false },
            { subject: '진로', homework: false, changed: false },
            { subject: '정보', homework: false, changed: false },
            { subject: '국어', homework: false, changed: false }
          ],
          수: [
            { subject: '정보', homework: false, changed: false },
            { subject: '통합사회', homework: false, changed: false },
            { subject: '수학', homework: false, changed: false },
            { subject: '영어', homework: false, changed: false },
            { subject: '체육', homework: false, changed: false },
            { subject: '국어', homework: false, changed: false },
            { subject: '통합과학', homework: false, changed: false }
          ],
          목: [
            { subject: '통합사회', homework: false, changed: false },
            { subject: '정보', homework: false, changed: false },
            { subject: '한국사', homework: false, changed: false },
            { subject: '영어', homework: false, changed: false },
            { subject: '수학', homework: false, changed: false },
            { subject: '통합과학', homework: false, changed: false }
          ],
          금: [
            { subject: '국어', homework: false, changed: false },
            { subject: '한국사', homework: false, changed: false },
            { subject: '통합사회', homework: false, changed: false },
            { subject: '수학', homework: false, changed: false },
            { subject: '창체', homework: false, changed: false },
            { subject: '창체', homework: false, changed: false }
          ]
        }
      },
      {
        class: '1-10', days: {
          월: [
            { subject: '통합과학', homework: false, changed: false },
            { subject: '통합사회', homework: false, changed: false },
            { subject: '영어', homework: false, changed: false },
            { subject: '국어', homework: false, changed: false },
            { subject: '한국사', homework: false, changed: false },
            { subject: '정보', homework: false, changed: false },
            { subject: '수학', homework: false, changed: false }
          ],
          화: [
            { subject: '한국사', homework: false, changed: false },
            { subject: '통합사회', homework: false, changed: false },
            { subject: '수학', homework: false, changed: false },
            { subject: '국어', homework: false, changed: false },
            { subject: '통합과학', homework: false, changed: false },
            { subject: '과학탐구실험', homework: false, changed: false }
          ],
          수: [
            { subject: '영어', homework: false, changed: false },
            { subject: '한국사', homework: false, changed: false },
            { subject: '통합과학', homework: false, changed: false },
            { subject: '통합사회', homework: false, changed: false },
            { subject: '국어', homework: false, changed: false },
            { subject: '정보', homework: false, changed: false },
            { subject: '수학', homework: false, changed: false }
          ],
          목: [
            { subject: '영어', homework: false, changed: false },
            { subject: '체육', homework: false, changed: false },
            { subject: '진로', homework: false, changed: false },
            { subject: '국어', homework: false, changed: false },
            { subject: '통합과학', homework: false, changed: false },
            { subject: '통합사회', homework: false, changed: false }
          ],
          금: [
            { subject: '영어', homework: false, changed: false },
            { subject: '수학', homework: false, changed: false },
            { subject: '정보', homework: false, changed: false },
            { subject: '체육', homework: false, changed: false },
            { subject: '창체', homework: false, changed: false },
            { subject: '창체', homework: false, changed: false }
          ]
        }
      },
      // 2학년
      {
        class: '2-1', days: {
          월: [
            { subject: '문학', homework: false, changed: false },
            { subject: '운동과 건강', homework: false, changed: false },
            { subject: '생명과학I', homework: false, changed: false },
            { subject: '지구과학I', homework: false, changed: false },
            { subject: '일본어', homework: false, changed: false },
            { subject: '영어I', homework: false, changed: false },
            { subject: '수학I', homework: false, changed: false }
          ],
          화: [
            { subject: '문학', homework: false, changed: false },
            { subject: '화학I', homework: false, changed: false },
            { subject: '운동과 건강', homework: false, changed: false },
            { subject: '일본어', homework: false, changed: false },
            { subject: '생활과 윤리', homework: false, changed: false },
            { subject: '수학I', homework: false, changed: false }
          ],
          수: [
            { subject: '지구과학I', homework: false, changed: false },
            { subject: '영어I', homework: false, changed: false },
            { subject: '수학I', homework: false, changed: false },
            { subject: '화학I', homework: false, changed: false },
            { subject: '문학', homework: false, changed: false },
            { subject: '생명과학I', homework: false, changed: false },
            { subject: '일본어', homework: false, changed: false }
          ],
          목: [
            { subject: '수학I', homework: false, changed: false },
            { subject: '지구과학I', homework: false, changed: false },
            { subject: '영어I', homework: false, changed: false },
            { subject: '생활 과윤리', homework: false, changed: false },
            { subject: '화학I', homework: false, changed: false },
            { subject: '생명과학I', homework: false, changed: false }
          ],
          금: [
            { subject: '문학', homework: false, changed: false },
            { subject: '진로', homework: false, changed: false },
            { subject: '영어I', homework: false, changed: false },
            { subject: '생활과 윤리', homework: false, changed: false },
            { subject: '창제', homework: false, changed: false },
            { subject: '창체', homework: false, changed: false }
          ]
        }
      },
      {
        class: '2-2', days: {
          월: [
            { subject: '일본어', homework: false, changed: false },
            { subject: '문학', homework: false, changed: false },
            { subject: '화학I', homework: false, changed: false },
            { subject: '한국지리', homework: false, changed: false },
            { subject: '운동과 건강', homework: false, changed: false },
            { subject: '수학I', homework: false, changed: false },
            { subject: '영어I', homework: false, changed: false }
          ],
          화: [
            { subject: '영어I', homework: false, changed: false },
            { subject: '지구과학I', homework: false, changed: false },
            { subject: '수학I', homework: false, changed: false },
            { subject: '문학', homework: false, changed: false },
            { subject: '물리학I', homework: false, changed: false },
            { subject: '진로', homework: false, changed: false }
          ],
          수: [
            { subject: '한국지리', homework: false, changed: false },
            { subject: '문학', homework: false, changed: false },
            { subject: '영어I', homework: false, changed: false },
            { subject: '지구과학I', homework: false, changed: false },
            { subject: '운동과 건강', homework: false, changed: false },
            { subject: '화학I', homework: false, changed: false },
            { subject: '수학I', homework: false, changed: false }
          ],
          목: [
            { subject: '문학', homework: false, changed: false },
            { subject: '한국지리', homework: false, changed: false },
            { subject: '일본어', homework: false, changed: false },
            { subject: '물리학I', homework: false, changed: false },
            { subject: '지구과학I', homework: false, changed: false },
            { subject: '화학I', homework: false, changed: false }
          ],
          금: [
            { subject: '영어I', homework: false, changed: false },
            { subject: '수학I', homework: false, changed: false },
            { subject: '일본어', homework: false, changed: false },
            { subject: '물리학I', homework: false, changed: false },
            { subject: '창제', homework: false, changed: false },
            { subject: '창체', homework: false, changed: false }
          ]
        }
      }, {
        class: '2-3', days: {
          월: [
            { subject: '화학I', homework: false, changed: false },
            { subject: '중국어', homework: false, changed: false },
            { subject: '영어I', homework: false, changed: false },
            { subject: '수학I', homework: false, changed: false },
            { subject: '문학', homework: false, changed: false },
            { subject: '생명과학I', homework: false, changed: false },
            { subject: '지구과학I', homework: false, changed: false }
          ],
          화: [
            { subject: '지구과학I', homework: false, changed: false },
            { subject: '영어I', homework: false, changed: false },
            { subject: '중국어', homework: false, changed: false },
            { subject: '화학I', homework: false, changed: false },
            { subject: '생명과학I', homework: false, changed: false },
            { subject: '물리학I', homework: false, changed: false }
          ],
          수: [
            { subject: '물리학I', homework: false, changed: false },
            { subject: '중국어', homework: false, changed: false },
            { subject: '지구과학I', homework: false, changed: false },
            { subject: '운동과 건강', homework: false, changed: false },
            { subject: '수학I', homework: false, changed: false },
            { subject: '문학', homework: false, changed: false },
            { subject: '영어I', homework: false, changed: false }
          ],
          목: [
            { subject: '생명과학I', homework: false, changed: false },
            { subject: '물리학I', homework: false, changed: false },
            { subject: '수학I', homework: false, changed: false },
            { subject: '운동과 건강', homework: false, changed: false },
            { subject: '문학', homework: false, changed: false },
            { subject: '영어I', homework: false, changed: false }
          ],
          금: [
            { subject: '진로', homework: false, changed: false },
            { subject: '화학I', homework: false, changed: false },
            { subject: '문학', homework: false, changed: false },
            { subject: '수학I', homework: false, changed: false },
            { subject: '창체', homework: false, changed: false },
            { subject: '창체', homework: false, changed: false }
          ]
        }
      },
      {
        class: '2-4', days: {
          월: [
            { subject: '수학I', homework: false, changed: false },
            { subject: '영어I', homework: false, changed: false },
            { subject: '사회문화', homework: false, changed: false },
            { subject: '생활과 윤리', homework: false, changed: false },
            { subject: '진로', homework: false, changed: false },
            { subject: '문학', homework: false, changed: false },
            { subject: '일본어', homework: false, changed: false },
          ],
          화: [
            { subject: '운동과 건강', homework: false, changed: false },
            { subject: '경제', homework: false, changed: false },
            { subject: '문학', homework: false, changed: false },
            { subject: '수학I', homework: false, changed: false },
            { subject: '한국지리', homework: false, changed: false },
            { subject: '영어I', homework: false, changed: false }
          ],
          수: [
            { subject: '생활과 윤리', homework: false, changed: false },
            { subject: '수학I', homework: false, changed: false },
            { subject: '문학', homework: false, changed: false },
            { subject: '경제', homework: false, changed: false },
            { subject: '영어I', homework: false, changed: false },
            { subject: '사회문화', homework: false, changed: false },
            { subject: '일본어', homework: false, changed: false }
          ],
          목: [
            { subject: '영어I', homework: false, changed: false },
            { subject: '생활과 윤리', homework: false, changed: false },
            { subject: '문학', homework: false, changed: false },
            { subject: '한국지리', homework: false, changed: false },
            { subject: '경제', homework: false, changed: false },
            { subject: '사회문화', homework: false, changed: false }
          ],
          금: [
            { subject: '일본어', homework: false, changed: false },
            { subject: '운동과 건강', homework: false, changed: false },
            { subject: '수학I', homework: false, changed: false },
            { subject: '한국지리', homework: false, changed: false },
            { subject: '창체', homework: false, changed: false },
            { subject: '창체', homework: false, changed: false }
          ]
        }
      },
      {
        class: '2-5', days: {
          월: [
            { subject: '문학', homework: false, changed: false },
            { subject: '일본어', homework: false, changed: false },
            { subject: '화학I', homework: false, changed: false },
            { subject: '물리학I', homework: false, changed: false },
            { subject: '수학I', homework: false, changed: false },
            { subject: '영어I', homework: false, changed: false },
            { subject: '진로', homework: false, changed: false }
          ],
          화: [
            { subject: '영어I', homework: false, changed: false },
            { subject: '생명과학I', homework: false, changed: false },
            { subject: '일본어', homework: false, changed: false },
            { subject: '문학', homework: false, changed: false },
            { subject: '생활과 윤리', homework: false, changed: false },
            { subject: '수학I', homework: false, changed: false }
          ],
          수 : [
            { subject: '물리학I', homework: false, changed: false },
            { subject: '일본어', homework: false, changed: false },
            { subject: '문학', homework: false, changed: false },
            { subject: '생명과학I', homework: false, changed: false },
            { subject: '수학I', homework: false, changed: false },
            { subject: '화학I', homework: false, changed: false },
            { subject: '영어I', homework: false, changed: false }
          ],
          목: [
            { subject: '운동과 건강', homework: false, changed: false },
            { subject: '물리학I', homework: false, changed: false },
            { subject: '수학I', homework: false, changed: false },
            { subject: '생활과 윤리', homework: false, changed: false },
            { subject: '생명과학I', homework: false, changed: false },
            { subject: '화학I', homework: false, changed: false }
          ],
          금: [
            { subject: '문학', homework: false, changed: false },
            { subject: '영어I', homework: false, changed: false },
            { subject: '운동과 건강', homework: false, changed: false },
            { subject: '생활과 윤리', homework: false, changed: false },
            { subject: '창체', homework: false, changed: false },
            { subject: '창체', homework: false, changed: false }
          ]
        }
      },
      {
        class: '2-6', days: {
          월: [
            { subject: '문학', homework: false, changed: false },
            { subject: '수학I', homework: false, changed: false },
            { subject: '세계사', homework: false, changed: false },
            { subject: '생명과학I', homework: false, changed: false },
            { subject: '진로', homework: false, changed: false },
            { subject: '운동과 건강', homework: false, changed: false },
            { subject: '영어I', homework: false, changed: false }
          ],
          화: [
            { subject: '일본어', homework: false, changed: false },
            { subject: '한국지리', homework: false, changed: false },
            { subject: '문학', homework: false, changed: false },
            { subject: '수학I', homework: false, changed: false },
            { subject: '사회문화', homework: false, changed: false },
            { subject: '영어I', homework: false, changed: false }
          ],
          수: [
            { subject: '생명과학I', homework: false, changed: false },
            { subject: '영어I', homework: false, changed: false },
            { subject: '수학I', homework: false, changed: false },
            { subject: '한국지리', homework: false, changed: false },
            { subject: '일본어', homework: false, changed: false },
            { subject: '세계사', homework: false, changed: false },
            { subject: '운동과 건강', homework: false, changed: false }
          ],
          목: [
            { subject: '영어I', homework: false, changed: false },
            { subject: '생명과학I', homework: false, changed: false },
            { subject: '문학', homework: false, changed: false },
            { subject: '사회문화', homework: false, changed: false },
            { subject: '한국지리', homework: false, changed: false },
            { subject: '세계사', homework: false, changed: false }
          ],
          금: [
            { subject: '일본어', homework: false, changed: false },
            { subject: '문학', homework: false, changed: false },
            { subject: '수학I', homework: false, changed: false },
            { subject: '사회문화', homework: false, changed: false },
            { subject: '창체', homework: false, changed: false },
            { subject: '창체', homework: false, changed: false }
          ]
        }
      },
      {
        class: '2-7', days: {
          월: [
            { subject: '영어I', homework: false, changed: false },
            { subject: '일본어', homework: false, changed: false },
            { subject: '생명과학I', homework: false, changed: false },
            { subject: '사회문화', homework: false, changed: false },
            { subject: '생활과 윤리', homework: false, changed: false },
            { subject: '수학I', homework: false, changed: false },
            { subject: '문학', homework: false, changed: false }
          ],
          화: [
            
          ]
        }
      },
      // 3학년
      {
        class: '3-1', days: {
          월: [
            { subject: '수학', homework: false, changed: false },
            { subject: '과학', homework: false, changed: false },
            { subject: '영어', homework: false, changed: false },
            { subject: '체육', homework: false, changed: false },
            { subject: '국어', homework: false, changed: false }
          ],
          화: [
            { subject: '사회', homework: false, changed: false },
            { subject: '음악', homework: false, changed: false },
            { subject: '미술', homework: false, changed: false },
            { subject: '수학', homework: false, changed: false },
            { subject: '국어', homework: false, changed: false }
          ],
          수: [
            { subject: '과학', homework: false, changed: false },
            { subject: '영어', homework: false, changed: false },
            { subject: '국어', homework: false, changed: false },
            { subject: '사회', homework: false, changed: false },
            { subject: '체육', homework: false, changed: false }
          ],
          목: [
            { subject: '미술', homework: false, changed: false },
            { subject: '수학', homework: false, changed: false },
            { subject: '음악', homework: false, changed: false },
            { subject: '과학', homework: false, changed: false },
            { subject: '사회', homework: false, changed: false }
          ],
          금: [
            { subject: '체육', homework: false, changed: false },
            { subject: '국어', homework: false, changed: false },
            { subject: '영어', homework: false, changed: false },
            { subject: '수학', homework: false, changed: false },
            { subject: '미술', homework: false, changed: false }
          ]
        }
      },
      {
        class: '3-2', days: {
          월: [
            { subject: '수학', homework: false, changed: false },
            { subject: '과학', homework: false, changed: false },
            { subject: '영어', homework: false, changed: false },
            { subject: '체육', homework: false, changed: false },
            { subject: '국어', homework: false, changed: false }
          ],
          화: [
            { subject: '사회', homework: false, changed: false },
            { subject: '음악', homework: false, changed: false },
            { subject: '미술', homework: false, changed: false },
            { subject: '수학', homework: false, changed: false },
            { subject: '국어', homework: false, changed: false }
          ],
          수: [
            { subject: '과학', homework: false, changed: false },
            { subject: '영어', homework: false, changed: false },
            { subject: '국어', homework: false, changed: false },
            { subject: '사회', homework: false, changed: false },
            { subject: '체육', homework: false, changed: false }
          ],
          목: [
            { subject: '미술', homework: false, changed: false },
            { subject: '수학', homework: false, changed: false },
            { subject: '음악', homework: false, changed: false },
            { subject: '과학', homework: false, changed: false },
            { subject: '사회', homework: false, changed: false }
          ],
          금: [
            { subject: '체육', homework: false, changed: false },
            { subject: '국어', homework: false, changed: false },
            { subject: '영어', homework: false, changed: false },
            { subject: '수학', homework: false, changed: false },
            { subject: '미술', homework: false, changed: false }
          ]
        }
      }
    ];

    // 정렬 적용 (올바른 반 순서 유지)
    sampleData.sort((a, b) => {
      const numA = parseInt(a.class.split('-')[1], 10);
      const numB = parseInt(b.class.split('-')[1], 10);
      return numA - numB;
    });

    // 데이터 삽입
    await Timetable.deleteMany(); // 기존 데이터 제거 (선택 사항)
    await Timetable.insertMany(sampleData);
    console.log('Sample data inserted');
    process.exit();
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
  });
