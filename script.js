// --- 1. Theme Logic ---
const themeManager = {
    init() {
        const dark = localStorage.getItem('theme') === 'dark';
        document.body.classList.toggle('dark-mode', dark);
        const btn = document.getElementById('themeToggle');
        if (btn) btn.innerText = dark ? '☀️' : '🌙';
    },
    toggle() {
        const isDark = document.body.classList.toggle('dark-mode');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        const btn = document.getElementById('themeToggle');
        if (btn) btn.innerText = isDark ? '☀️' : '🌙';
    }
};

// --- 2. Data Logic ---
const dataManager = {
    key: 'myEduCourses',
    getCourses() {
        return JSON.parse(localStorage.getItem(this.key)) || [];
    },
    saveCourses(data) {
        localStorage.setItem(this.key, JSON.stringify(data));
    }
};
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js');
}

// --- 3. UI Functions ---
function displayCourses() {
    const grid = document.getElementById('courseGrid');
    if (!grid) return;
    const courses = dataManager.getCourses();
    grid.innerHTML = courses.map(c => `
        <div class="course-card">
            <div style="font-size:3rem; margin-bottom:10px;">${c.icon || '📚'}</div>
            <h3>${c.title}</h3>
            <p style="color:#888; margin-bottom:15px;">${c.desc || ''}</p>
            <button class="btn-view" onclick="location.href='lesson.html?id=${c.id}'">เรียนเลย</button>
        </div>
    `).join('');
}

function displayAdminList() {
    const list = document.getElementById('adminList');
    if (!list) return;
    const courses = dataManager.getCourses();
    list.innerHTML = courses.map(c => `
        <div class="glass-card" style="display:flex; justify-content:space-between; align-items:center;">
            <span>${c.icon} ${c.title}</span>
            <button onclick="deleteCourse(${c.id})" style="background:#ff4757; color:white; border:none; padding:8px 15px; border-radius:10px; cursor:pointer;">ลบ</button>
        </div>
    `).join('');
}

function saveCourse() {
    const title = document.getElementById('courseTitle').value.trim();
    if (!title) return alert('กรุณาใส่ชื่อวิชา');
    const courses = dataManager.getCourses();
    courses.push({
        id: Date.now(),
        title,
        desc: document.getElementById('courseDesc').value,
        icon: document.getElementById('courseIcon').value || '📚',
        content: ''
    });
    dataManager.saveCourses(courses);
    location.href = 'index.html';
}

function deleteCourse(id) {
    if (confirm('ยืนยันที่จะลบวิชานี้?')) {
        const courses = dataManager.getCourses().filter(c => c.id !== id);
        dataManager.saveCourses(courses);
        displayAdminList();
    }
}if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js');
}


document.addEventListener('DOMContentLoaded', themeManager.init);
