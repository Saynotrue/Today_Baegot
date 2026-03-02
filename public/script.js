document.getElementById('classSelect').addEventListener('change', function() {
    const selectedClass = this.value;
    const rows = document.querySelectorAll('#timetable tr');
  
    // 모든 행에 대해 색상 초기화
    rows.forEach(row => {
      row.classList.remove('class-green', 'class-blue', 'class-red');
    });
  
    // 학년별로 색상 적용
    if (selectedClass.startsWith('1-')) {
      rows.forEach(row => row.classList.add('class-green')); // 1학년 반은 초록색
    } else if (selectedClass.startsWith('2-')) {
      rows.forEach(row => row.classList.add('class-blue')); // 2학년 반은 파란색
    } else if (selectedClass.startsWith('3-')) {
      rows.forEach(row => row.classList.add('class-red')); // 3학년 반은 빨간색
    }
  });
  