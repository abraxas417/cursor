// 폰트 크기 조절 기능
let currentFontSize = 16; // 기본 폰트 크기 (px)
const MIN_FONT_SIZE = 12;
const MAX_FONT_SIZE = 24;
const FONT_SIZE_STEP = 2;

// localStorage에서 폰트 크기 불러오기
function loadFontSize() {
    const savedFontSize = localStorage.getItem('fontSize');
    if (savedFontSize) {
        currentFontSize = parseInt(savedFontSize);
        applyFontSize();
    }
}

// 폰트 크기 적용
function applyFontSize() {
    document.body.style.fontSize = currentFontSize + 'px';
    localStorage.setItem('fontSize', currentFontSize);
}

// 폰트 크기 증가
function increaseFontSize() {
    if (currentFontSize < MAX_FONT_SIZE) {
        currentFontSize += FONT_SIZE_STEP;
        applyFontSize();
    }
}

// 폰트 크기 감소
function decreaseFontSize() {
    if (currentFontSize > MIN_FONT_SIZE) {
        currentFontSize -= FONT_SIZE_STEP;
        applyFontSize();
    }
}

// 페이지 로드 시 폰트 크기 적용
loadFontSize();

// 폰트 크기 버튼 이벤트
document.getElementById('fontSizeIncrease').addEventListener('click', increaseFontSize);
document.getElementById('fontSizeDecrease').addEventListener('click', decreaseFontSize);

// 다크모드 토글 기능
const darkModeToggle = document.getElementById('darkModeToggle');
const toggleIcon = document.getElementById('toggleIcon');
const toggleText = document.getElementById('toggleText');
const body = document.body;

// localStorage에서 다크모드 설정 불러오기
function loadDarkMode() {
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) {
        body.classList.add('dark-mode');
        toggleIcon.textContent = '☀️';
        toggleText.textContent = '라이트모드';
    } else {
        body.classList.remove('dark-mode');
        toggleIcon.textContent = '🌙';
        toggleText.textContent = '다크모드';
    }
}

// 다크모드 토글 함수
function toggleDarkMode() {
    body.classList.toggle('dark-mode');
    
    const isDarkMode = body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
    
    if (isDarkMode) {
        toggleIcon.textContent = '☀️';
        toggleText.textContent = '라이트모드';
    } else {
        toggleIcon.textContent = '🌙';
        toggleText.textContent = '다크모드';
    }
}

// 페이지 로드 시 다크모드 설정 적용
loadDarkMode();

// 버튼 클릭 이벤트
darkModeToggle.addEventListener('click', toggleDarkMode);

// 일기 저장 및 관리 기능
const STORAGE_KEY = 'diaryEntries';
const diaryForm = document.getElementById('diaryFormElement');
const diaryList = document.getElementById('diaryList');
const diaryItems = document.getElementById('diaryItems');
const diaryFormSection = document.getElementById('diaryForm');
const modal = document.getElementById('diaryModal');
const closeModal = document.getElementById('closeModal');

// localStorage에서 일기 목록 가져오기
function getDiaries() {
    const diariesJson = localStorage.getItem(STORAGE_KEY);
    return diariesJson ? JSON.parse(diariesJson) : [];
}

// localStorage에 일기 목록 저장하기
function saveDiaries(diaries) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(diaries));
}

// 일기 저장하기
function saveDiary(title, content) {
    const diaries = getDiaries();
    const newDiary = {
        id: Date.now(),
        title: title,
        content: content,
        date: new Date().toLocaleString('ko-KR')
    };
    diaries.unshift(newDiary); // 최신 일기를 맨 위에 추가
    saveDiaries(diaries);
    return newDiary;
}

// 일기 목록 표시하기
function displayDiaries() {
    const diaries = getDiaries();
    diaryItems.innerHTML = '';

    if (diaries.length === 0) {
        diaryItems.innerHTML = '<div class="empty-message">저장된 일기가 없습니다.</div>';
        return;
    }

    diaries.forEach(diary => {
        const diaryItem = document.createElement('div');
        diaryItem.className = 'diary-item';
        diaryItem.onclick = () => showDiaryDetail(diary);

        const preview = diary.content.length > 50 
            ? diary.content.substring(0, 50) + '...' 
            : diary.content;

        diaryItem.innerHTML = `
            <div class="diary-item-title">${diary.title}</div>
            <div class="diary-item-date">${diary.date}</div>
            <div class="diary-item-preview">${preview}</div>
        `;

        diaryItems.appendChild(diaryItem);
    });
}

// 일기 상세보기
function showDiaryDetail(diary) {
    document.getElementById('modalTitle').textContent = diary.title;
    document.getElementById('modalDate').textContent = diary.date;
    document.getElementById('modalBody').textContent = diary.content;
    modal.style.display = 'block';
}

// 폼 보이기
function showForm() {
    diaryFormSection.style.display = 'block';
    diaryList.style.display = 'none';
}

// 목록 보이기
function showList() {
    diaryFormSection.style.display = 'none';
    diaryList.style.display = 'block';
    displayDiaries();
}

// 폼 제출 이벤트
diaryForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const title = document.getElementById('title').value.trim();
    const content = document.getElementById('content').value.trim();

    if (title && content) {
        saveDiary(title, content);
        diaryForm.reset();
        alert('일기가 저장되었습니다!');
        showList(); // 저장 후 목록으로 이동
    }
});

// 모달 닫기
closeModal.addEventListener('click', function() {
    modal.style.display = 'none';
});

// 모달 외부 클릭 시 닫기
window.addEventListener('click', function(e) {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// 페이지 로드 시 일기 목록 표시
displayDiaries();

