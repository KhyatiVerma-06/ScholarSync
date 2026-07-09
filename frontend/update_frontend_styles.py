from pathlib import Path
root = Path(__file__).resolve().parent
login_css = root / 'css' / 'login.css'
dashboard_css = root / 'css' / 'dashboard.css'

def write_login_css():
    login_css.write_text(r'''/* ==========================================
        SCHOLARSYNC LOGIN
========================================== */

@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap');

:root {
    --primary: #4F46E5;
    --secondary: #7C3AED;
    --accent: #06B6D4;
    --surface: #FFFFFF;
    --surface-soft: rgba(255, 255, 255, 0.92);
    --text: #111827;
    --muted: #6B7280;
    --border: #E5E7EB;
    --shadow: 0 30px 80px rgba(15, 23, 42, 0.12);
    --radius: 28px;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Poppins', sans-serif;
}

html {
    scroll-behavior: smooth;
}

body {
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    background: radial-gradient(circle at top left, rgba(99, 102, 241, 0.22), transparent 24%),
        radial-gradient(circle at bottom right, rgba(79, 70, 229, 0.14), transparent 22%),
        linear-gradient(135deg, #eef2ff, #dbeafe, #f3e8ff);
    overflow-x: hidden;
    color: var(--text);
    position: relative;
}

.background {
    position: absolute;
    inset: 0;
    overflow: hidden;
    z-index: -1;
}

.background span {
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.22);
    filter: blur(14px);
    animation: drift 18s linear infinite;
}

.background span:nth-child(1) {
    width: 260px;
    height: 260px;
    left: -60px;
    top: 80px;
}

.background span:nth-child(2) {
    width: 180px;
    height: 180px;
    right: 90px;
    top: 120px;
}

.background span:nth-child(3) {
    width: 220px;
    height: 220px;
    bottom: 80px;
    left: 22%;
}

.background span:nth-child(4) {
    width: 150px;
    height: 150px;
    bottom: 120px;
    right: 120px;
}

@keyframes drift {
    0% { transform: translateY(0) rotate(0deg); }
    50% { transform: translateY(-35px) rotate(180deg); }
    100% { transform: translateY(0) rotate(360deg); }
}

.container {
    width: min(1180px, calc(100% - 40px));
    min-height: 720px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    border-radius: 36px;
    overflow: hidden;
    background: rgba(255, 255, 255, 0.78);
    box-shadow: var(--shadow);
    backdrop-filter: blur(22px);
}

.left {
    position: relative;
    padding: 72px 70px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 28px;
    color: white;
    background: linear-gradient(135deg, #4F46E5, #7C3AED);
}

.left::before {
    content: "";
    position: absolute;
    width: 340px;
    height: 340px;
    right: -110px;
    top: -110px;
    background: rgba(255, 255, 255, 0.12);
    border-radius: 50%;
}

.left::after {
    content: "";
    position: absolute;
    width: 200px;
    height: 200px;
    left: -70px;
    bottom: -70px;
    background: rgba(255, 255, 255, 0.08);
    border-radius: 50%;
}

.logo {
    display: flex;
    align-items: center;
    gap: 16px;
}

.logo img {
    width: 56px;
}

.left h2 {
    font-size: clamp(2.4rem, 3.4vw, 4rem);
    line-height: 1.02;
}

.left p {
    max-width: 520px;
    font-size: 1rem;
    line-height: 1.8;
    opacity: 0.95;
}

.hero-image {
    position: relative;
    min-height: 250px;
    border-radius: 32px;
    background: rgba(255, 255, 255, 0.14);
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.16);
    overflow: hidden;
}

.hero-image::before {
    content: "";
    position: absolute;
    width: 200px;
    height: 200px;
    top: -40px;
    left: 18px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.18);
}

.hero-image::after {
    content: "";
    position: absolute;
    width: 170px;
    height: 170px;
    bottom: -40px;
    right: 18px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.12);
}

.hero-image img {
    position: relative;
    width: 92%;
    height: auto;
    display: block;
    margin: 0 auto;
    animation: float 6s ease-in-out infinite;
}

@keyframes float {
    0% { transform: translateY(0); }
    50% { transform: translateY(-15px); }
    100% { transform: translateY(0); }
}

.right {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 56px 48px;
    background: rgba(255, 255, 255, 0.92);
}

.login-card {
    width: min(100%, 460px);
    background: rgba(255, 255, 255, 0.98);
    padding: 48px;
    border-radius: 32px;
    box-shadow: var(--shadow);
    border: 1px solid rgba(148, 163, 184, 0.22);
}

.login-card h2 {
    font-size: 2.4rem;
    margin-bottom: 8px;
    color: #111827;
}

.login-card p {
    color: var(--muted);
    margin-bottom: 30px;
    font-size: 0.98rem;
}

.input-box {
    position: relative;
    margin-bottom: 22px;
}

.input-box input {
    width: 100%;
    padding: 18px 52px 18px 50px;
    border: 1px solid var(--border);
    border-radius: 18px;
    font-size: 0.98rem;
    outline: none;
    transition: border-color 0.3s ease, box-shadow 0.3s ease, background 0.3s ease;
    background: #f8fafc;
    color: var(--text);
}

.input-box input:focus {
    border-color: var(--primary);
    background: white;
    box-shadow: 0 0 0 6px rgba(79, 70, 229, 0.12);
}

.input-box i:first-child {
    position: absolute;
    left: 18px;
    top: 50%;
    transform: translateY(-50%);
    color: var(--muted);
}

#togglePassword {
    position: absolute;
    right: 18px;
    top: 50%;
    transform: translateY(-50%);
    z-index: 10;
    cursor: pointer;
    color: var(--muted);
    font-size: 18px;
    line-height: 1;
}

#togglePassword:hover {
    color: var(--primary);
}

.options {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    margin-bottom: 30px;
    font-size: 0.95rem;
}

.options label {
    display: flex;
    align-items: center;
    gap: 10px;
    color: var(--muted);
    font-weight: 500;
}

.options a {
    color: var(--primary);
    text-decoration: none;
    font-weight: 600;
}

button[type="submit"] {
    width: 100%;
    padding: 16px 0;
    border: none;
    border-radius: 18px;
    background: linear-gradient(135deg, var(--primary), var(--secondary));
    color: white;
    font-size: 1rem;
    font-weight: 700;
    cursor: pointer;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    box-shadow: 0 18px 36px rgba(79, 70, 229, 0.22);
}

button[type="submit"]:hover {
    transform: translateY(-2px);
}

.divider {
    margin: 34px 0;
    display: flex;
    align-items: center;
    gap: 16px;
    color: #8b94a6;
    font-size: 0.8rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
}

.divider::before,
.divider::after {
    content: "";
    flex: 1;
    height: 1px;
    background: var(--border);
}

.social {
    display: flex;
    justify-content: space-between;
    gap: 14px;
}

.social button {
    flex: 1;
    min-height: 52px;
    border: 1px solid var(--border);
    border-radius: 16px;
    background: #F8FAFB;
    color: #334155;
    font-size: 1rem;
    cursor: pointer;
    transition: transform 0.3s ease, background 0.3s ease, border-color 0.3s ease;
}

.social button:hover {
    transform: translateY(-2px);
    background: white;
    border-color: rgba(79, 70, 229, 0.24);
}

.register {
    margin-top: 28px;
    text-align: center;
    color: var(--muted);
    font-size: 0.95rem;
}

.register a {
    color: var(--primary);
    font-weight: 700;
}

@media (max-width: 1060px) {
    body {
        overflow: auto;
    }
    .container {
        grid-template-columns: 1fr;
        width: min(100%, 940px);
        min-height: auto;
    }
    .left,
    .right {
        padding: 42px 34px;
    }
    .hero-image {
        min-height: 200px;
    }
}

@media (max-width: 720px) {
    .container {
        border-radius: 0;
        width: 100%;
        margin: 0;
    }
    .left {
        padding: 32px 24px;
    }
    .right {
        padding: 32px 22px;
    }
    .login-card {
        width: 100%;
        padding: 32px 24px;
        border-radius: 28px;
    }
    .options {
        flex-direction: column;
        align-items: flex-start;
    }
    .social {
        flex-direction: column;
    }
    .social button {
        width: 100%;
    }
}
''', encoding='utf-8')

def write_dashboard_css():
    dashboard_css.write_text(r'''/* ==========================================
        SCHOLARSYNC 2.0
        PREMIUM DASHBOARD UI
========================================== */

@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap');

:root {
    --primary: #5B5FEF;
    --secondary: #7C4DFF;
    --accent: #06B6D4;
    --success: #22C55E;
    --warning: #F59E0B;
    --danger: #EF4444;
    --background: #EFF3FF;
    --card: #FFFFFF;
    --text: #111827;
    --text-light: #6B7280;
    --border: #E5E7EB;
    --shadow: 0 20px 40px rgba(15, 23, 42, 0.12);
    --radius: 24px;
    --transition: 0.35s ease;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Poppins', sans-serif;
}

html {
    scroll-behavior: smooth;
}

body {
    min-height: 100vh;
    display: flex;
    overflow-x: hidden;
    background: radial-gradient(circle at top left, rgba(91, 95, 239, 0.16), transparent 26%),
        radial-gradient(circle at bottom right, rgba(124, 77, 255, 0.14), transparent 22%),
        linear-gradient(180deg, #F8FBFF 0%, #EFF3FF 100%);
    color: var(--text);
}

.background {
    position: fixed;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    z-index: -2;
    background: linear-gradient(135deg, #EEF2FF 0%, #F9FAFF 100%);
}

.background::before,
.background::after {
    content: '';
    position: absolute;
    border-radius: 50%;
    filter: blur(120px);
}

.background::before {
    width: 520px;
    height: 520px;
    left: -190px;
    top: -190px;
    background: rgba(91, 95, 239, 0.16);
}

.background::after {
    width: 460px;
    height: 460px;
    right: -180px;
    bottom: -180px;
    background: rgba(124, 77, 255, 0.12);
}

.sidebar {
    width: 280px;
    min-height: 100vh;
    background: rgba(255, 255, 255, 0.92);
    backdrop-filter: blur(24px);
    border-right: 1px solid rgba(229, 231, 235, 0.9);
    padding: 32px 24px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    position: sticky;
    top: 0;
    box-shadow: var(--shadow);
}

.logo {
    display: flex;
    justify-content: center;
    margin-bottom: 32px;
}

.dashboard-logo {
    width: 160px;
    transition: transform 0.4s ease;
}

.dashboard-logo:hover {
    transform: scale(1.06);
}

.sidebar ul {
    list-style: none;
}

.sidebar li {
    display: flex;
    align-items: center;
    gap: 18px;
    padding: 16px 18px;
    border-radius: 18px;
    margin-bottom: 12px;
    cursor: pointer;
    color: #4b5563;
    font-weight: 500;
    transition: var(--transition);
}

.sidebar li i {
    width: 24px;
    text-align: center;
    font-size: 18px;
}

.sidebar li:hover,
.sidebar li.active {
    background: linear-gradient(90deg, var(--primary), var(--secondary));
    color: white;
    transform: translateX(6px);
}

.logout-btn {
    width: 100%;
    padding: 14px 18px;
    border-radius: 18px;
    background: linear-gradient(135deg, var(--primary), var(--secondary));
    color: white;
    font-weight: 600;
    box-shadow: 0 18px 35px rgba(91, 95, 239, 0.2);
}

.main {
    flex: 1;
    padding: 32px 36px;
}

.topbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 18px;
    margin-bottom: 32px;
}

.search-box {
    display: flex;
    align-items: center;
    width: 420px;
    min-width: 240px;
    background: white;
    padding: 16px 22px;
    border-radius: 18px;
    box-shadow: var(--shadow);
    transition: transform 0.3s ease;
}

.search-box:hover {
    transform: translateY(-2px);
}

.search-box i {
    color: #9ca3af;
    margin-right: 14px;
}

.search-box input {
    width: 100%;
    border: none;
    outline: none;
    font-size: 0.95rem;
    background: transparent;
    color: var(--text);
}

.top-right {
    display: flex;
    align-items: center;
    gap: 18px;
}

.notification {
    width: 52px;
    height: 52px;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    background: white;
    box-shadow: var(--shadow);
    cursor: pointer;
    position: relative;
    transition: transform 0.3s ease;
}

.notification:hover {
    transform: translateY(-3px);
}

.notification span {
    position: absolute;
    top: 8px;
    right: 8px;
    width: 20px;
    height: 20px;
    background: var(--danger);
    color: white;
    font-size: 11px;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 50%;
}

.profile {
    display: flex;
    align-items: center;
    gap: 15px;
    background: white;
    padding: 12px 18px;
    border-radius: 999px;
    box-shadow: var(--shadow);
}

.profile img {
    width: 52px;
    height: 52px;
    border-radius: 50%;
    border: 3px solid #EEF2FF;
}

.profile h4 {
    font-size: 0.95rem;
    margin-bottom: 2px;
}

.profile p {
    font-size: 0.8rem;
    color: #6b7280;
}

.hero {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 46px;
    border-radius: 28px;
    margin-bottom: 32px;
    background: linear-gradient(135deg, #5B5FEF, #7C4DFF);
    color: white;
    position: relative;
    overflow: hidden;
    box-shadow: 0 25px 55px rgba(91, 95, 239, 0.25);
}

.hero::before,
.hero::after {
    content: '';
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.08);
}

.hero::before {
    width: 340px;
    height: 340px;
    right: -120px;
    top: -120px;
}

.hero::after {
    width: 220px;
    height: 220px;
    left: -80px;
    bottom: -80px;
}

.hero-left {
    max-width: 560px;
    z-index: 1;
}

.hero-left h1 {
    font-size: clamp(2rem, 2.4vw, 3.2rem);
    margin-bottom: 16px;
}

.hero-left p {
    font-size: 1rem;
    line-height: 1.8;
    margin-bottom: 30px;
    opacity: 0.92;
}

.hero-buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
}

.hero-logo {
    width: 240px;
    animation: floatLogo 6s ease-in-out infinite;
    filter: drop-shadow(0 24px 35px rgba(0, 0, 0, 0.18));
}

@keyframes floatLogo {
    0% { transform: translateY(0); }
    50% { transform: translateY(-18px); }
    100% { transform: translateY(0); }
}

.stats {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 24px;
    margin-bottom: 32px;
}

.stat-card {
    background: rgba(255, 255, 255, 0.92);
    backdrop-filter: blur(20px);
    border-radius: 24px;
    padding: 28px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-shadow: var(--shadow);
    transition: transform 0.35s ease, box-shadow 0.35s ease;
    position: relative;
    overflow: hidden;
    border: 1px solid rgba(255, 255, 255, 0.7);
}

.stat-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 30px 60px rgba(15, 23, 42, 0.14);
}

.stat-card::before {
    content: '';
    position: absolute;
    width: 140px;
    height: 140px;
    right: -50px;
    top: -50px;
    border-radius: 50%;
    background: rgba(91, 95, 239, 0.08);
    transition: transform 0.4s ease;
}

.stat-card:hover::before { transform: scale(1.7); }

.stat-card p {
    font-size: 0.92rem;
    color: var(--text-light);
    margin-bottom: 10px;
}

.stat-card h1 {
    font-size: 2.5rem;
    font-weight: 700;
}

.icon { width: 72px; height: 72px; display: flex; justify-content: center; align-items: center; border-radius: 18px; font-size: 28px; color: white; }
.icon.blue { background: linear-gradient(135deg, #3B82F6, #2563EB); }
.icon.purple { background: linear-gradient(135deg, #7C4DFF, #5B5FEF); }
.icon.orange { background: linear-gradient(135deg, #FB923C, #F97316); }
.icon.green { background: linear-gradient(135deg, #22C55E, #16A34A); }

.quick-actions {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 24px;
    margin-bottom: 32px;
}

.quick-card {
    background: white;
    padding: 32px 26px;
    border-radius: 24px;
    box-shadow: var(--shadow);
    text-align: center;
    transition: transform 0.35s ease, box-shadow 0.35s ease;
    position: relative;
    overflow: hidden;
}

.quick-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 30px 60px rgba(15, 23, 42, 0.14);
}

.quick-card::before {
    content: '';
    position: absolute;
    width: 140px;
    height: 140px;
    border-radius: 50%;
    background: rgba(91, 95, 239, 0.08);
    right: -60px;
    top: -60px;
    transition: transform 0.4s ease;
}

.quick-card:hover::before { transform: scale(1.5); }

.quick-icon {
    width: 75px;
    height: 75px;
    display: flex;
    justify-content: center;
    align-items: center;
    margin: 0 auto 22px;
    font-size: 30px;
    color: white;
    border-radius: 20px;
}

.quick-card h3 { margin-bottom: 12px; font-size: 1.15rem; }
.quick-card p { font-size: 0.95rem; color: #52575f; line-height: 1.75; margin-bottom: 20px; }
.quick-card button { padding: 14px 22px; border-radius: 16px; background: linear-gradient(135deg, var(--primary), var(--secondary)); color: white; font-weight: 600; }

.dashboard-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 28px; margin-bottom: 32px; }
.left-panel, .right-panel { display: flex; flex-direction: column; gap: 24px; }
.dashboard-card { background: white; padding: 28px; border-radius: 24px; box-shadow: var(--shadow); transition: transform 0.3s ease; }
.dashboard-card:hover { transform: translateY(-4px); }
.card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
.card-header h2 { font-size: 1.2rem; font-weight: 700; }
.card-header a { text-decoration: none; font-weight: 600; color: var(--primary); }
canvas { width: 100% !important; height: 320px !important; }

.student-table { width: 100%; border-collapse: collapse; }
.student-table th { background: #F8FAFC; padding: 16px; text-align: left; font-size: 0.95rem; color: #4b5563; }
.student-table td { padding: 18px; border-bottom: 1px solid #f1f5f9; font-size: 0.95rem; color: #334155; }
.student-table tr:hover { background: #F8FAFC; }

.activity-list { display: flex; flex-direction: column; gap: 18px; }
.activity-item { display: flex; gap: 18px; align-items: center; padding: 18px; border-radius: 20px; transition: background 0.3s ease; }
.activity-item:hover { background: #F8FAFC; }
.activity-icon { width: 56px; height: 56px; display: flex; justify-content: center; align-items: center; border-radius: 16px; font-size: 20px; color: white; }
.activity-icon.blue { background: #3B82F6; }
.activity-icon.green { background: #22C55E; }
.activity-icon.orange { background: #FB923C; }

button { border: none; cursor: pointer; font-family: 'Poppins'; transition: transform 0.3s ease; }
.btn { padding: 14px 25px; border-radius: 16px; background: linear-gradient(135deg, var(--primary), var(--secondary)); color: white; font-weight: 600; box-shadow: 0 12px 25px rgba(91, 95, 239, 0.18); }
.btn:hover { transform: translateY(-2px); }
.primary-btn { padding: 14px 25px; border-radius: 16px; background: white; color: var(--primary); font-weight: 600; box-shadow: 0 12px 25px rgba(91, 95, 239, 0.12); }
.primary-btn:hover { transform: translateY(-2px); }

.footer { text-align: center; padding: 24px 0; color: #6b7280; font-size: 0.92rem; margin-top: 20px; }

@media (max-width: 1200px) { .dashboard-grid { grid-template-columns: 1fr; } }
@media (max-width: 900px) { .sidebar { position: fixed; left: -300px; transition: left 0.4s ease; z-index: 1000; } .sidebar.show { left: 0; } .main { padding: 24px 20px; } .hero { flex-direction: column; text-align: center; gap: 28px; } .search-box { width: 100%; } .stats { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 700px) { .sidebar { position: relative; width: 100%; min-height: auto; } .main { padding: 20px 16px; } .stats, .quick-actions { grid-template-columns: 1fr; } .topbar { flex-direction: column; align-items: stretch; } .profile { display: none; } .hero-left h1 { font-size: 2rem; } .hero-logo { width: 180px; } }

body.dark { --background: #0F172A; --card: #1E293B; --text: #F8FAFC; --text-light: #CBD5E1; --border: #334155; background: #0F172A; color: var(--text); }
body.dark .sidebar, body.dark .dashboard-card, body.dark .stat-card, body.dark .quick-card, body.dark .profile, body.dark .search-box, body.dark .notification { background: #1E293B; color: white; border: 1px solid rgba(255, 255, 255, 0.08); }
body.dark input { background: #334155; color: white; }
body.dark table th { background: #273449; }
body.dark table td { border-color: #334155; }
body.dark .activity-item:hover { background: #273449; }

::-webkit-scrollbar { width: 10px; }
::-webkit-scrollbar-track { background: #EEF2FF; }
::-webkit-scrollbar-thumb { background: rgba(91, 95, 239, 0.4); border-radius: 999px; }
''', encoding='utf-8')


def update_dashboard_html():
    path = root / 'dashboard.html'
    text = path.read_text(encoding='utf-8')
    text = text.replace('<button onclick="openCourseModal()">', '<button type="button" class="btn" onclick="openCourseModal()">')
    text = text.replace('<button onclick="openBranchModal()">', '<button type="button" class="btn" onclick="openBranchModal()">')
    text = text.replace('<button>\n\n                Generate\n\n            </button>', '<button type="button" class="btn">\n\n                Generate\n\n            </button>')
    path.write_text(text, encoding='utf-8')

write_login_css()
write_dashboard_css()
update_dashboard_html()
print('updated')
# ''', encoding='utf-8')