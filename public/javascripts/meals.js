// 날짜 탐색 함수 (어제 또는 내일)
function navigateDay(direction) {
    const currentDate = new Date();
    currentDate.setDate(currentDate.getDate() + direction); // direction이 -1이면 어제, 1이면 내일
  
    const year = currentDate.getFullYear();
    const month = String(currentDate.getMonth() + 1).padStart(2, '0');
    const day = String(currentDate.getDate()).padStart(2, '0');
  
    // 페이지 URL에 해당 날짜의 급식 정보를 요청
    window.location.href = `/meals?date=${year}-${month}-${day}`; // 네이스 API 형식에 맞춘 YYYY-MM-DD
  }
  
  // 날짜 탐색 이벤트 추가
  document.getElementById('prev-day').addEventListener('click', () => navigateDay(-1)); // 이전 버튼
  document.getElementById('next-day').addEventListener('click', () => navigateDay(1)); // 다음 버튼
  document.getElementById('today').addEventListener('click', () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
  
    window.location.href = `/meals?date=${year}-${month}-${day}`; // 오늘 날짜로 이동
  });
  
  // 페이지 로드 시 기본적으로 현재 날짜에 대한 급식 정보를 표시
  window.addEventListener('DOMContentLoaded', () => {
    const currentDate = new Date();
    const year = currentDate.getFullYear();
    const month = String(currentDate.getMonth() + 1).padStart(2, '0');
    const day = String(currentDate.getDate()).padStart(2, '0');
  
    const dateElement = document.getElementById('meal-date');
    if (dateElement) {
      dateElement.textContent = `${year}-${month}-${day}`; // 현재 날짜를 표시
    }
  });
  