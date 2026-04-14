// --- General Data Models (Mock) ---
let subjects = [
    { id: 'mon_lang', names: { en: 'Mongolian Language', mn: 'Монгол хэл' } },
    { id: 'mon_script', names: { en: 'Traditional Script', mn: 'Үндэсний бичиг' } },
    { id: 'mon_lit', names: { en: 'Mongolian Literature', mn: 'Уран зохиол' } },
    { id: 'mon_hist', names: { en: 'Mongolian History', mn: 'Монголын түүх' } }
];

let students = [
    { id: '1', names: { en: 'Bat-Erdene', mn: 'Бат-Эрдэнэ' }, email: 'student1@school.mn', password: '1234', avatar: 'https://i.pravatar.cc/150?img=33' },
    { id: '2', names: { en: 'Nomin', mn: 'Номин' }, email: 'student2@school.mn', password: '1234', avatar: 'https://i.pravatar.cc/150?img=5' },
    { id: '3', names: { en: 'Tengis', mn: 'Тэнгис' }, email: 'student3@school.mn', password: '1234', avatar: 'https://i.pravatar.cc/150?img=12' },
];

let systemUsers = [
    { id: 'admin1', role: 'admin', names: { en: 'Admin', mn: 'Админ' }, email: 'admin@school.mn', password: 'admin123', avatar: 'https://i.pravatar.cc/150?img=11' },
    { id: 'teacher1', role: 'teacher', names: { en: 'Mrs. Tuya', mn: 'Туяа багш' }, email: 'teacher@school.mn', password: 'teach123', avatar: 'https://i.pravatar.cc/150?img=32' }
];

let grades = [
    { id: 'g1', studentId: '1', subjectId: 'mon_lang', grade: 95 },
    { id: 'g3', studentId: '2', subjectId: 'mon_lit', grade: 92 },
    { id: 'g4', studentId: '3', subjectId: 'mon_hist', grade: 75 },
];

let homeworks = [
    { id: 'hw1', subjectId: 'mon_lang', titles: { en: 'Grammar Exercises', mn: 'Дүрмийн дасгал' }, dueDate: '2026-04-20', status: 'pending' },
    { id: 'hw2', subjectId: 'mon_script', titles: { en: 'Write Alphabet', mn: 'Цагаан толгой бичих' }, dueDate: '2026-04-18', status: 'completed' },
];

let messages = []; // { id, senderId, receiverId, text, timestamp }
let activeChatId = null;

let schedule = [
    { id: 'sch_1', type: 'class', time: '08:00 - 08:40', names: { en: 'Period 1', mn: '1-р цаг' } },
    { id: 'sch_2', type: 'break', time: '08:40 - 08:45', names: { en: 'Short Break', mn: 'Богино завсарлага' } },
    { id: 'sch_3', type: 'class', time: '08:45 - 09:25', names: { en: 'Period 2', mn: '2-р цаг' } },
    { id: 'sch_4', type: 'break', time: '09:25 - 09:45', names: { en: 'Long Break', mn: 'Их завсарлага' } },
    { id: 'sch_5', type: 'class', time: '09:45 - 10:25', names: { en: 'Period 3', mn: '3-р цаг' } },
    { id: 'sch_6', type: 'break', time: '10:25 - 10:30', names: { en: 'Short Break', mn: 'Богино завсарлага' } },
    { id: 'sch_7', type: 'class', time: '10:30 - 11:10', names: { en: 'Period 4', mn: '4-р цаг' } },
    { id: 'sch_8', type: 'break', time: '11:10 - 12:00', names: { en: 'Lunch Break', mn: 'Үдийн цайны завсарлага' } },
    { id: 'sch_9', type: 'class', time: '12:00 - 12:40', names: { en: 'Period 5', mn: '5-р цаг' } },
    { id: 'sch_10', type: 'break', time: '12:40 - 12:45', names: { en: 'Short Break', mn: 'Богино завсарлага' } },
    { id: 'sch_11', type: 'class', time: '12:45 - 13:25', names: { en: 'Period 6', mn: '6-р цаг' } },
    { id: 'sch_12', type: 'break', time: '13:25 - 14:00', names: { en: 'Shift Transition Break', mn: 'Ээлж солигдох завсарлага' } },
    { id: 'sch_13', type: 'class', time: '14:00 - 14:40', names: { en: 'Afternoon Period 1', mn: 'Үдээс хойшхи 1-р цаг' } },
    { id: 'sch_14', type: 'break', time: '14:40 - 14:50', names: { en: 'Short Break', mn: 'Богино завсарлага' } },
    { id: 'sch_15', type: 'class', time: '14:50 - 15:30', names: { en: 'Afternoon Period 2', mn: 'Үдээс хойшхи 2-р цаг' } }
];
let activeScheduleId = null;

const aiUser = { id: 'ai', role: 'ai', names: { en: 'Odgerel (AI)', mn: 'Одгэрэл (AI)' }, avatar: 'https://cdn-icons-png.flaticon.com/512/4712/4712035.png' };

function getUnifiedUsers() {
    return [...systemUsers, ...students.map(s => ({ ...s, role: 'student', studentId: s.id })), aiUser];
}

// --- Translations ---
const translations = {
    en: {
        appTitle: "School App", login: "Sign In", signup: "Sign Up", email: "Email", password: "Password",
        loginBtn: "Log In", createAccount: "Create Account", invalidLogin: "Invalid Email or Password!", 
        googleLogin: "Sign in with Google", teacherLogin: "Log in as Teacher", logout: "Logout", dashboard: "Dashboard", grades: "Grades", 
        homework: "Homework", manageClasses: "Manage Classes", manageStudents: "Manage Students",
        totalStudents: "Total Students", averageGrade: "Average Grade", upcomingHomework: "Upcoming Homework", 
        recentGrades: "Recent Grades", studentName: "Student Name", subject: "Subject", grade: "Grade", 
        title: "Title", dueDate: "Due Date", status: "Status", completed: "Completed", pending: "Pending", 
        allSubjects: "All Subjects", addClass: "Add Class", addStudent: "Add Student", edit: "Edit",
        cancel: "Cancel", save: "Save", action: "Action",
        messages: "Messages", typeMessage: "Type a message...", send: "Send", selectContact: "Select a contact to chat",
        schedule: "Schedule", editSchedule: "Edit Schedule"
    },
    mn: {
        appTitle: "Сургуулийн Апп", login: "Нэвтрэх", signup: "Бүртгүүлэх", email: "И-Мэйл", password: "Нууц үг",
        loginBtn: "Нэвтрэх", createAccount: "Бүртгүүлэх", invalidLogin: "И-Мэйл эсвэл Нууц үг буруу байна!", 
        googleLogin: "Google-ээр нэвтрэх", teacherLogin: "Багшаар нэвтрэх", logout: "Гарах", dashboard: "Хянах самбар", grades: "Дүнгийн жагсаалт", 
        homework: "Гэрийн даалгавар", manageClasses: "Хичээл удирдах", manageStudents: "Сурагч удирдах",
        totalStudents: "Нийт сурагч", averageGrade: "Дундаж дүн", upcomingHomework: "Ирж буй даалгавар", 
        recentGrades: "Сүүлийн үеийн дүнгүүд", studentName: "Сурагчийн нэр", subject: "Хичээл", grade: "Дүн", 
        title: "Гарчиг", dueDate: "Хугацаа", status: "Төлөв", completed: "Хийгдсэн", pending: "Хүлээгдэж буй", 
        allSubjects: "Бүх хичээл", addClass: "Хичээл нэмэх", addStudent: "Сурагч нэмэх", edit: "Засах",
        cancel: "Цуцлах", save: "Хадгалах", action: "Үйлдэл",
        messages: "Зурвас", typeMessage: "Зурвас бичих...", send: "Илгээх", selectContact: "Харилцах хүнээ сонгоно уу",
        schedule: "Цагийн хуваарь", editSchedule: "Хуваарь засах"
    }
};

// --- State ---
let currentLang = 'en';
let currentView = 'dashboard';
let currentUser = null; 
let pendingEditId = null;
let tempStudentGrades = [];
let isDarkMode = true; // Started in index.html with class .dark-mode

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    initThemeLogic();
    initLanguageToggles();
    initLoginScreen();
});

function initThemeLogic() {
    const applyTheme = () => {
        if(isDarkMode) document.body.classList.add('dark-mode');
        else document.body.classList.remove('dark-mode');
        
        const icon = document.querySelector('#app-theme-toggle span');
        const iconLogin = document.querySelector('#login-theme-toggle span');
        if(icon) icon.textContent = isDarkMode ? 'light_mode' : 'dark_mode';
        if(iconLogin) iconLogin.textContent = isDarkMode ? 'light_mode' : 'dark_mode';
    };
    
    document.getElementById('app-theme-toggle').onclick = () => { isDarkMode = !isDarkMode; applyTheme(); };
    document.getElementById('login-theme-toggle').onclick = () => { isDarkMode = !isDarkMode; applyTheme(); };
    applyTheme(); // Init
}

// --- Authentication UI ---
function initLoginScreen() {
    updateStaticsTranslations();
    
    // Tabs Logic
    document.getElementById('tab-signin').onclick = () => {
        document.getElementById('tab-signin').classList.add('active');
        document.getElementById('tab-signup').classList.remove('active');
        document.getElementById('form-signin').style.display = 'block';
        document.getElementById('form-signup').style.display = 'none';
    };
    document.getElementById('tab-signup').onclick = () => {
        document.getElementById('tab-signup').classList.add('active');
        document.getElementById('tab-signin').classList.remove('active');
        document.getElementById('form-signup').style.display = 'block';
        document.getElementById('form-signin').style.display = 'none';
    };

    // Actual Login Logic
    document.getElementById('login-btn').onclick = () => {
        const email = document.getElementById('login-email').value.trim();
        const pass = document.getElementById('login-password').value.trim();
        const errorMsg = document.getElementById('login-error');
        
        const user = getUnifiedUsers().find(u => u.email === email && u.password === pass);
        if (user) {
            errorMsg.style.display = 'none';
            login(user);
        } else {
            errorMsg.style.display = 'block';
        }
    };
    
    // Google Login Mock
    document.getElementById('google-btn').onclick = () => {
        alert(currentLang === 'en' ? "Simulated Google OAuth Sequence complete! Logging in as Admin..." : "Google-ээр амжилттай нэвтэрлээ! Админ руу орж байна...");
        const adminUser = systemUsers.find(u => u.role === 'admin');
        login(adminUser);
    };
    
    // Register Logic
    document.getElementById('register-btn').onclick = () => {
        const enN = document.getElementById('reg-name-en').value.trim() || 'New User';
        const mnN = document.getElementById('reg-name-mn').value.trim() || 'Шинэ хэрэглэгч';
        const role = document.getElementById('reg-role')?.value || 'student';
        const em = document.getElementById('reg-email').value.trim();
        const ps = document.getElementById('reg-password').value.trim();
        
        if(!em || !ps) { alert("Please enter email and password / Имэйл, нууц үг оруулна уу"); return; }
        
        const nId = role === 'student' ? 's_' + Date.now() : 't_' + Date.now();
        const newUser = { id: nId, role: role, names: { en: enN, mn: mnN }, email: em, password: ps, avatar: `https://i.pravatar.cc/150?img=${Math.floor(Math.random()*70)}` };
        
        if(role === 'teacher') {
            systemUsers.push(newUser);
            alert("Teacher Account Created!");
            login(newUser);
        } else {
            students.push(newUser);
            alert("Student Account Created!");
            login({ ...newUser, studentId: nId });
        }
    };

    document.getElementById('logout-btn').onclick = logout;
}

function login(user) {
    currentUser = user;
    currentView = 'dashboard';
    document.getElementById('login-overlay').style.display = 'none';
    document.getElementById('app-container').style.display = 'flex';
    
    document.getElementById('user-avatar').src = user.avatar;
    document.getElementById('user-name').textContent = user.names[currentLang];
    
    buildNavigation();
    renderApp();
}

function logout() {
    currentUser = null;
    document.getElementById('app-container').style.display = 'none';
    document.getElementById('login-overlay').style.display = 'flex';
    document.getElementById('login-email').value = '';
    document.getElementById('login-password').value = '';
}

function buildNavigation() {
    const navLinks = document.getElementById('nav-links');
    navLinks.innerHTML = '';
    
    const items = [
        { id: 'dashboard', icon: 'dashboard', i18nKey: 'dashboard' },
        { id: 'grades', icon: 'grade', i18nKey: 'grades' },
        { id: 'homework', icon: 'menu_book', i18nKey: 'homework' },
        { id: 'messages', icon: 'chat', i18nKey: 'messages' },
        { id: 'schedule', icon: 'calendar_month', i18nKey: 'schedule' }
    ];

    if (currentUser.role === 'admin' || currentUser.role === 'teacher') {
        items.push({ id: 'students', icon: 'groups', i18nKey: 'manageStudents' });
        items.push({ id: 'classes', icon: 'school', i18nKey: 'manageClasses' });
    }

    items.forEach(item => {
        const li = document.createElement('li');
        li.innerHTML = `<a href="#" class="${item.id === currentView ? 'active' : ''}" data-view="${item.id}"><span class="material-symbols-rounded">${item.icon}</span><span data-i18n="${item.i18nKey}">${translations[currentLang][item.i18nKey]}</span></a>`;
        li.querySelector('a').addEventListener('click', (e) => {
            e.preventDefault();
            document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
            e.currentTarget.classList.add('active');
            currentView = item.id;
            renderApp();
        });
        navLinks.appendChild(li);
    });
}

function initLanguageToggles() {
    const toggleLang = () => {
        currentLang = currentLang === 'en' ? 'mn' : 'en';
        document.getElementById('current-lang').textContent = currentLang.toUpperCase();
        document.getElementById('login-current-lang').textContent = currentLang.toUpperCase();
        if (currentUser) document.getElementById('user-name').textContent = currentUser.names[currentLang];
        updateStaticsTranslations();
        if (currentUser) { buildNavigation(); renderApp(); } 
    };
    document.getElementById('lang-toggle').addEventListener('click', toggleLang);
    document.getElementById('login-lang-toggle').addEventListener('click', toggleLang);
}

function updateStaticsTranslations() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (translations[currentLang][key]) el.textContent = translations[currentLang][key];
    });
}

function renderApp() {
    updateStaticsTranslations();
    const container = document.getElementById('view-container');
    document.getElementById('page-title').textContent = translations[currentLang][currentView];
    
    container.style.opacity = 0;
    setTimeout(() => {
        if (currentView === 'dashboard') container.innerHTML = renderDashboard();
        else if (currentView === 'grades') container.innerHTML = renderGrades(null);
        else if (currentView === 'homework') container.innerHTML = renderHomework();
        else if (currentView === 'classes') container.innerHTML = renderClassManager();
        else if (currentView === 'students') container.innerHTML = renderStudentManager();
        else if (currentView === 'messages') container.innerHTML = renderMessages();
        else if (currentView === 'schedule') container.innerHTML = renderSchedule();
        
        container.style.opacity = 1;
        
        if (currentView === 'grades') attachGradeListeners();
        if (currentView === 'classes') attachClassManagerListeners();
        if (currentView === 'students') attachStudentManagerListeners();
        if (currentView === 'messages') attachMessageListeners();
        if (currentView === 'schedule') attachScheduleListeners();
    }, 50);
}

// --- View Renderers ---
function getVisibleGrades() { return currentUser.role === 'student' ? grades.filter(g => g.studentId === currentUser.studentId) : grades; }
function getVisibleHomework() { return homeworks; }

function renderDashboard() {
    const t = translations[currentLang];
    const visibleGrades = getVisibleGrades();
    const isStudent = currentUser.role === 'student';
    let avgGrade = visibleGrades.length ? Math.round(visibleGrades.reduce((acc, g) => acc + g.grade, 0) / visibleGrades.length) : 0;
    let hwC = getVisibleHomework().filter(h => h.status === 'pending').length;

    let html = `<div class="dashboard-grid">`;
    if (!isStudent) html += `<div class="stat-card"><div class="stat-icon blue"><span class="material-symbols-rounded">group</span></div><div class="stat-details"><h3>${t.totalStudents}</h3><p>${students.length}</p></div></div>`;
    html += `<div class="stat-card"><div class="stat-icon gold"><span class="material-symbols-rounded">analytics</span></div><div class="stat-details"><h3>${isStudent ? 'My Average Grade' : t.averageGrade}</h3><p>${avgGrade}%</p></div></div>
             <div class="stat-card"><div class="stat-icon blue"><span class="material-symbols-rounded">pending_actions</span></div><div class="stat-details"><h3>${t.upcomingHomework}</h3><p>${hwC}</p></div></div></div>
        <div class="table-container"><div class="table-header"><h3>${t.recentGrades}</h3></div><table><thead><tr>${!isStudent ? `<th>${t.studentName}</th>` : ''}<th>${t.subject}</th><th>${t.grade}</th></tr></thead><tbody>`;

    visibleGrades.slice(0, 5).forEach(g => {
        const student = students.find(s => s.id === g.studentId);
        const subject = subjects.find(s => s.id === g.subjectId);
        const b = g.grade >= 90 ? 'excellent' : (g.grade >= 80 ? 'good' : 'pending');
        html += `<tr>`;
        if (!isStudent && student) html += `<td class="row-align"><img src="${student.avatar}" style="width: 32px; height: 32px; border-radius: 50%"> ${student.names[currentLang]}</td>`;
        html += `<td>${subject ? subject.names[currentLang] : ''}</td><td><span class="badge ${b}">${g.grade}%</span></td></tr>`;
    });
    return html + `</tbody></table></div>`;
}

function renderGrades(filterV) {
    const t = translations[currentLang];
    const isS = currentUser.role === 'student';
    let opts = `<option value="all">${t.allSubjects}</option>`;
    subjects.forEach(s => { opts += `<option value="${s.id}" ${filterV === s.id ? 'selected' : ''}>${s.names[currentLang]}</option>`; });

    let html = `<div class="filter-bar"><select id="subject-filter">${opts}</select></div>
        <div class="table-container"><table><thead><tr>${!isS ? `<th>${t.studentName}</th>` : ''}<th>${t.subject}</th><th>${t.grade}</th></tr></thead><tbody>`;

    let gds = getVisibleGrades();
    if (filterV && filterV !== 'all') gds = gds.filter(g => g.subjectId === filterV);

    gds.forEach(g => {
        const st = students.find(s => s.id === g.studentId);
        const sb = subjects.find(s => s.id === g.subjectId) || { names: { en: 'Unknown', mn: 'Unknown' } };
        const b = g.grade >= 90 ? 'excellent' : (g.grade >= 80 ? 'good' : 'pending');
        html += `<tr>`;
        if (!isS && st) html += `<td class="row-align"><img src="${st.avatar}" style="width:32px;height:32px;border-radius:50%"> ${st.names[currentLang]}</td>`;
        html += `<td>${sb.names[currentLang]}</td><td><span class="badge ${b}">${g.grade}%</span></td></tr>`;
    });
    return html + `</tbody></table></div>`;
}

function attachGradeListeners() {
    const filter = document.getElementById('subject-filter');
    if (filter) {
        filter.onchange = (e) => { document.getElementById('view-container').innerHTML = renderGrades(e.target.value); attachGradeListeners(); };
    }
}

function renderHomework() {
    const t = translations[currentLang];
    let html = `<div class="table-container"><table><thead><tr><th>${t.title}</th><th>${t.subject}</th><th>${t.dueDate}</th><th>${t.status}</th></tr></thead><tbody>`;
    getVisibleHomework().forEach(h => {
        const sb = subjects.find(s => s.id === h.subjectId) || { names: { en: '', mn: '' } };
        const sc = h.status === 'completed' ? 'excellent' : 'pending';
        html += `<tr><td><strong>${h.titles[currentLang]}</strong></td><td>${sb.names[currentLang]}</td>
                 <td>${h.dueDate}</td><td><span class="badge ${sc}">${h.status==='completed'?t.completed:t.pending}</span></td></tr>`;
    });
    return html + `</tbody></table></div>`;
}

// --- Management ---
function renderStudentManager() {
    const t = translations[currentLang];
    let html = `<div class="filter-bar"><button class="primary-btn" id="add-student-btn" style="width: auto;">+ ${t.addStudent}</button></div>
        <div class="table-container"><table><thead><tr><th>Avatar</th><th>English Name</th><th>Mongolian Name</th><th>${t.action}</th></tr></thead><tbody>`;
    students.forEach(s => {
        html += `<tr><td><img src="${s.avatar}" style="width:38px;height:38px;border-radius:50%;"></td>
                <td>${s.names.en}</td><td>${s.names.mn}</td>
                <td class="actions-cell"><button class="btn blue small edit-student-btn" data-id="${s.id}">${t.edit}</button></td></tr>`;
    });
    return html + `</tbody></table></div>`;
}

function attachStudentManagerListeners() {
    document.getElementById('add-student-btn').onclick = () => showStudentModal(null);
    document.querySelectorAll('.edit-student-btn').forEach(b => { b.onclick = (e) => showStudentModal(e.target.dataset.id); });
}

function showStudentModal(id) {
    const modal = document.getElementById('student-modal');
    pendingEditId = id;

    const select = document.getElementById('sm-subject-select'); select.innerHTML = '';
    subjects.forEach(s => { select.innerHTML += `<option value="${s.id}">${s.names[currentLang]}</option>`; });

    if (id) {
        const s = students.find(st => st.id === id);
        document.getElementById('student-modal-title').textContent = "Edit Student Profile";
        document.getElementById('sm-input-en').value = s.names.en; document.getElementById('sm-input-mn').value = s.names.mn;
        document.getElementById('sm-grades-section').style.display = 'flex';
        tempStudentGrades = grades.filter(g => g.studentId === id).map(g => ({...g}));
    } else {
        document.getElementById('student-modal-title').textContent = "Add New Student";
        document.getElementById('sm-input-en').value = ''; document.getElementById('sm-input-mn').value = '';
        document.getElementById('sm-grades-section').style.display = 'none';
        tempStudentGrades = [];
    }
    renderTempGradesList(); modal.style.display = 'flex';

    document.getElementById('sm-cancel-btn').onclick = () => modal.style.display = 'none';
    document.getElementById('sm-add-grade-btn').onclick = () => {
        const sjId = select.value; const sc = parseInt(document.getElementById('sm-grade-input').value);
        if (isNaN(sc)) return;
        const ex = tempStudentGrades.find(g => g.subjectId === sjId);
        if (ex) ex.grade = sc; else tempStudentGrades.push({ id: 'g' + Date.now(), studentId: id, subjectId: sjId, grade: sc });
        document.getElementById('sm-grade-input').value = ''; renderTempGradesList();
    };

    document.getElementById('sm-save-btn').onclick = () => {
        const eN = document.getElementById('sm-input-en').value.trim(); const mN = document.getElementById('sm-input-mn').value.trim();
        if (!eN || !mN) return;
        if (pendingEditId) {
            const s = students.find(st => st.id === pendingEditId);
            s.names.en = eN; s.names.mn = mN;
            grades = grades.filter(g => g.studentId !== pendingEditId).concat(tempStudentGrades);
        } else {
            students.push({ id: 's_' + Date.now(), names: { en: eN, mn: mN }, email: 'new@school.mn', password: '123', avatar: `https://i.pravatar.cc/150?img=${Math.floor(Math.random()*70)}` });
        }
        modal.style.display = 'none'; if (currentView === 'students') renderApp();
    };
}

function renderTempGradesList() {
    const list = document.getElementById('sm-grades-list'); list.innerHTML = '';
    tempStudentGrades.forEach(g => {
        const sb = subjects.find(s => s.id === g.subjectId);
        const li = document.createElement('li');
        li.innerHTML = `<span>${sb.names[currentLang]}</span> <strong>${g.grade}%</strong><button class="remove-grade-btn"><span class="material-symbols-rounded" style="font-size:16px;">delete</span></button>`;
        li.querySelector('button').onclick = () => { tempStudentGrades = tempStudentGrades.filter(tg => tg.id !== g.id); renderTempGradesList(); };
        list.appendChild(li);
    });
}

function renderClassManager() {
    const t = translations[currentLang];
    let html = `<div class="filter-bar"><button class="primary-btn" id="add-class-btn" style="width: auto;">+ ${t.addClass}</button></div>
        <div class="table-container"><table><thead><tr><th>ID</th><th>English Name</th><th>Mongolian Name</th><th>${t.action}</th></tr></thead><tbody>`;
    subjects.forEach(s => {
        html += `<tr><td>${s.id}</td><td>${s.names.en}</td><td>${s.names.mn}</td><td class="actions-cell"><button class="btn blue small edit-class-btn" data-id="${s.id}">${t.edit}</button></td></tr>`;
    });
    return html + `</tbody></table></div>`;
}

function attachClassManagerListeners() {
    document.getElementById('add-class-btn').onclick = () => showClassModal(null);
    document.querySelectorAll('.edit-class-btn').forEach(b => { b.onclick = (e) => showClassModal(e.target.dataset.id); });
}

function showClassModal(id) {
    const modal = document.getElementById('prompt-modal'); pendingEditId = id;
    if (id) {
        const s = subjects.find(s => s.id === id);
        document.getElementById('modal-title').textContent = "Edit Subject";
        document.getElementById('modal-input-en').value = s.names.en; document.getElementById('modal-input-mn').value = s.names.mn;
    } else {
        document.getElementById('modal-title').textContent = "Add New Subject";
        document.getElementById('modal-input-en').value = ''; document.getElementById('modal-input-mn').value = '';
    }
    modal.style.display = 'flex';
    document.getElementById('modal-cancel-btn').onclick = () => modal.style.display = 'none';
    document.getElementById('modal-save-btn').onclick = () => {
        const eN = document.getElementById('modal-input-en').value.trim(); const mN = document.getElementById('modal-input-mn').value.trim();
        if (!eN || !mN) return;
        if (pendingEditId) { const s = subjects.find(s => s.id === pendingEditId); s.names.en = eN; s.names.mn = mN; }
        else { subjects.push({ id: 'subj_' + Date.now(), names: { en: eN, mn: mN } }); }
        modal.style.display = 'none'; if(currentView === 'classes') renderApp();
    };
}

// --- Messages / Chat ---
function renderMessages() {
    const allUsers = getUnifiedUsers();
    
    // Determine contact list based on role
    let contacts = [aiUser];
    if (currentUser.role === 'student') {
        const staff = systemUsers.filter(u => u.role === 'teacher' || u.role === 'admin');
        contacts = [...contacts, ...staff];
    } else {
        const activeStudents = students.map(s => ({...s, id: s.id}));
        contacts = [...contacts, ...activeStudents];
    }

    if(!activeChatId && contacts.length > 0) activeChatId = contacts[0].id;

    let contactsHtml = contacts.map(c => `
        <div class="contact-item ${c.id === activeChatId ? 'active' : ''}" data-id="${c.id}">
            <img src="${c.avatar}" alt="Avatar">
            <div class="contact-info">
                <h4>${c.names[currentLang]}</h4>
                <p>${c.role === 'ai' ? (currentLang==='en'?'Always Online':'Байнга онлайн') : (c.role === 'student' ? (currentLang==='en'?'Student':'Сурагч') : (currentLang==='en'?'Staff':'Багш'))}</p>
            </div>
        </div>
    `).join('');

    let chatHtml = `<div style="flex:1; display:flex; align-items:center; justify-content:center; color:var(--text-muted);">${translations[currentLang].selectContact}</div>`;
    
    if (activeChatId) {
        const activeContact = contacts.find(c => c.id === activeChatId);
        const myId = currentUser.id; 
        const thread = messages.filter(m => 
            (m.senderId === myId && m.receiverId === activeChatId) || 
            (m.senderId === activeChatId && m.receiverId === myId)
        );

        const bubblesHtml = thread.map(m => {
            const isMine = m.senderId === myId;
            return `
                <div class="message ${isMine ? 'sent' : 'received'}">
                    ${m.text}
                    <div class="message-time">${new Date(m.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
                </div>
            `;
        }).join('');

        chatHtml = `
            <div class="chat-header">
                <img src="${activeContact.avatar}" alt="Avatar">
                <h3>${activeContact.names[currentLang]}</h3>
            </div>
            <div class="chat-history" id="chat-history">
                ${bubblesHtml || `<div style="text-align:center; color:var(--text-muted); margin-top:20px;">No messages yet.</div>`}
            </div>
            <div class="chat-input-area">
                <input type="text" id="chat-input" placeholder="${translations[currentLang].typeMessage}" autocomplete="off">
                <button id="chat-send-btn">${translations[currentLang].send} <span class="material-symbols-rounded" style="margin-left: 5px; font-size: 18px;">send</span></button>
            </div>
        `;
    }

    return `
        <div class="messenger-container stagger-anim">
            <div class="contact-list-pane">
                ${contactsHtml}
            </div>
            <div class="chat-pane">
                ${chatHtml}
            </div>
        </div>
    `;
}

function attachMessageListeners() {
    document.querySelectorAll('.contact-item').forEach(el => {
        el.onclick = () => {
            activeChatId = el.dataset.id;
            renderApp();
            setTimeout(() => {
                const hist = document.getElementById('chat-history');
                if(hist) hist.scrollTop = hist.scrollHeight;
            }, 50);
        };
    });

    const sendBtn = document.getElementById('chat-send-btn');
    const input = document.getElementById('chat-input');
    if (sendBtn && input) {
        const sendMsg = () => {
            const text = input.value.trim();
            if (!text) return;
            const myId = currentUser.id;
            
            messages.push({ id: Date.now().toString(), senderId: myId, receiverId: activeChatId, text: text, timestamp: Date.now() });
            
            if (activeChatId === 'ai') simulateAIResponse(text);
            
            renderApp();
            setTimeout(() => {
                const hist = document.getElementById('chat-history');
                if(hist) hist.scrollTop = hist.scrollHeight;
                input.focus();
            }, 50);
        };
        sendBtn.onclick = sendMsg;
        input.onkeypress = (e) => { if (e.key === 'Enter') sendMsg(); };
    }
}

function simulateAIResponse(userText) {
    const textLow = userText.toLowerCase();
    let replyEn = "I am Odgerel, your virtual assistant. How can I help you today?";
    let replyMn = "Би бол Одгэрэл, таны виртуал туслах. Танд юугаар туслах вэ?";

    if (textLow.includes('grade') || textLow.includes('дүн')) {
        replyEn = "You can view your current performance in the 'Grades' tab on your left sidebar!";
        replyMn = "Та зүүн талын 'Дүнгийн жагсаалт' цэснээс өөрийн дүнгээ харах боломжтой!";
    } else if (textLow.includes('hello') || textLow.includes('сайн уу')) {
        replyEn = "Hello there! Have a great day learning.";
        replyMn = "Сайн байна уу! Хичээлдээ амжилт гаргаарай.";
    } else if (textLow.includes('help') || textLow.includes('тусламж')) {
        replyEn = "I can help you navigate the system! Try asking me about 'grades'.";
        replyMn = "Би танд системийг ашиглахад тусална! 'дүн' гэх мэтээр асуугаарай.";
    }

    setTimeout(() => {
        messages.push({ id: Date.now().toString(), senderId: 'ai', receiverId: currentUser.id, text: currentLang === 'en' ? replyEn : replyMn, timestamp: Date.now() });
        if (currentView === 'messages' && activeChatId === 'ai') {
            renderApp();
            setTimeout(() => {
                const hist = document.getElementById('chat-history');
                if(hist) hist.scrollTop = hist.scrollHeight;
            }, 50);
        }
    }, 1200);
}

// --- Schedule / Timeline ---
function renderSchedule() {
    let html = `
    <div class="table-container stagger-anim" style="max-width: 800px; margin: 0 auto; background: var(--bg-color); border: none; box-shadow: none;">
        <div class="timeline-container">`;
    
    schedule.forEach(block => {
        const isClass = block.type === 'class';
        html += `
        <div class="timeline-row">
            <div class="timeline-time">${block.time}</div>
            <div class="timeline-divider">
                <div class="timeline-dot ${block.type}"></div>
                <div class="timeline-line"></div>
            </div>
            <div class="timeline-content ${block.type}">
                <h4>${block.names[currentLang]}</h4>
                ${(currentUser.role === 'teacher' || currentUser.role === 'admin') ? 
                `<button class="btn outline small timeline-edit-btn" data-id="${block.id}" style="margin-top: 10px; display: inline-flex;">
                    <span class="material-symbols-rounded" style="font-size: 16px; margin-right: 4px;">edit</span> ${translations[currentLang].edit}
                </button>` : ''}
            </div>
        </div>
        `;
    });
    
    html += `
        </div>
    </div>`;
    return html;
}

function attachScheduleListeners() {
    document.querySelectorAll('.timeline-edit-btn').forEach(btn => {
        btn.onclick = () => {
            const id = btn.dataset.id;
            const block = schedule.find(s => s.id === id);
            activeScheduleId = id;
            document.getElementById('tm-time').value = block.time;
            document.getElementById('tm-type').value = block.type;
            document.getElementById('tm-en').value = block.names.en;
            document.getElementById('tm-mn').value = block.names.mn;
            document.getElementById('timeline-modal').style.display = 'flex';
        };
    });

    document.getElementById('tm-cancel-btn').onclick = () => {
        document.getElementById('timeline-modal').style.display = 'none';
        activeScheduleId = null;
    };

    document.getElementById('tm-save-btn').onclick = () => {
        if (!activeScheduleId) return;
        const block = schedule.find(s => s.id === activeScheduleId);
        block.time = document.getElementById('tm-time').value.trim() || block.time;
        block.type = document.getElementById('tm-type').value;
        block.names.en = document.getElementById('tm-en').value.trim() || block.names.en;
        block.names.mn = document.getElementById('tm-mn').value.trim() || block.names.mn;
        
        document.getElementById('timeline-modal').style.display = 'none';
        activeScheduleId = null;
        if (currentView === 'schedule') renderApp();
    };
}
