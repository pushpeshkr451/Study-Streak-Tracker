import React, { useState, useEffect } from 'react';
import CalendarHeatmap from 'react-calendar-heatmap';
import 'react-calendar-heatmap/dist/styles.css';
import './App.css';

const SUBJECT_MULTIPLIERS = {
  "Algorithms": 1.5,
  "Computer Organization and Architecture (COA)": 1.5,
  "Theory of Computation (TOC)": 1.5,
  "Compiler Design (CD)": 1.2,
  "Databases (DBMS)": 1.2,
  "Operating Systems (OS)": 1.2,
  "Computer Networks (CN)": 1.2,
  "Engineering Mathematics": 1.2,
  "Digital Logic": 1.0,
  "Programming and Data Structures (PDS)": 1.0,
  "General Aptitude (GA)": 1.0
};

const TEST_SUBJECT_OPTIONS = [
  "Full Length Mock Paper",
  ...Object.keys(SUBJECT_MULTIPLIERS)
];

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [logs, setLogs] = useState(() => JSON.parse(localStorage.getItem('studyLogs')) || []);
  const [tests, setTests] = useState(() => JSON.parse(localStorage.getItem('testLogs')) || []);
  const [totalXP, setTotalXP] = useState(() => JSON.parse(localStorage.getItem('totalXP')) || 0);
  const [currentStreak, setCurrentStreak] = useState(() => JSON.parse(localStorage.getItem('currentStreak')) || 0);
  const [maxStreak, setMaxStreak] = useState(() => JSON.parse(localStorage.getItem('maxStreak')) || 0);
  const [lastStudyDate, setLastStudyDate] = useState(() => localStorage.getItem('lastStudyDate') || null);
  
  // Streak Freeze State Management
  const [freezeSlots, setFreezeSlots] = useState(() => JSON.parse(localStorage.getItem('freezeSlots')) ?? 2);
  const [rechargeProgress, setRechargeProgress] = useState(() => JSON.parse(localStorage.getItem('rechargeProgress')) || 0);

  // Profile Information States
  const [profilePic, setProfilePic] = useState(() => localStorage.getItem('userProfilePic') || '');
  const [fullName, setFullName] = useState(() => localStorage.getItem('userFullName') || 'Pushpesh Kumar');
  const [username, setUsername] = useState(() => localStorage.getItem('userHandleName') || 'pushpeshkr451');
  const [isEditingProfile, setIsEditingProfile] = useState(false);

  const [tempName, setTempName] = useState(fullName);
  const [tempUser, setTempUser] = useState(username);
  const [selectedSubject, setSelectedSubject] = useState(Object.keys(SUBJECT_MULTIPLIERS)[0]);
  const [minutes, setMinutes] = useState(30);
  
  const [testSubject, setTestSubject] = useState(TEST_SUBJECT_OPTIONS[0]);
  const [testName, setTestName] = useState('');
  const [totalMarks, setTotalMarks] = useState('');
  const [obtainedMarks, setObtainedMarks] = useState('');

  // Auto evaluate missed tracker days via freeze shield on startup
  useEffect(() => {
    if (lastStudyDate) {
      const today = new Date(); today.setHours(0, 0, 0, 0);
      const lastDate = new Date(lastStudyDate); lastDate.setHours(0, 0, 0, 0);
      const diffDays = Math.floor((today - lastDate) / (1000 * 60 * 60 * 24));

      if (diffDays > 1) {
        let missedDays = diffDays - 1;
        if (freezeSlots >= missedDays) {
          setFreezeSlots(prev => prev - missedDays);
          const updatedDateStr = new Date(today.setDate(today.getDate() - 1)).toISOString().split('T')[0];
          setLastStudyDate(updatedDateStr);
        } else {
          setCurrentStreak(0);
          setFreezeSlots(2);
          setRechargeProgress(0);
        }
      }
    }
  }, [lastStudyDate, freezeSlots]);

  useEffect(() => {
    localStorage.setItem('studyLogs', JSON.stringify(logs));
    localStorage.setItem('testLogs', JSON.stringify(tests));
    localStorage.setItem('totalXP', JSON.stringify(totalXP));
    localStorage.setItem('currentStreak', JSON.stringify(currentStreak));
    localStorage.setItem('maxStreak', JSON.stringify(maxStreak));
    if (lastStudyDate) localStorage.setItem('lastStudyDate', lastStudyDate);
    localStorage.setItem('freezeSlots', JSON.stringify(freezeSlots));
    localStorage.setItem('rechargeProgress', JSON.stringify(rechargeProgress));
    localStorage.setItem('userProfilePic', profilePic);
    localStorage.setItem('userFullName', fullName);
    localStorage.setItem('userHandleName', username);
  }, [logs, tests, totalXP, currentStreak, maxStreak, lastStudyDate, freezeSlots, rechargeProgress, profilePic, fullName, username]);

  const level = Math.floor(totalXP / 500) + 1;
  const progressToNextLevel = (totalXP % 500) / 500 * 100;
  const totalMinutesStudied = logs.reduce((sum, log) => sum + log.minutes, 0);

  // Optimized base64 compression system
  const handleProfilePicChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target.result;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const MAX_WIDTH = 120;
          const MAX_HEIGHT = 120;
          canvas.width = MAX_WIDTH;
          canvas.height = MAX_HEIGHT;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, MAX_WIDTH, MAX_HEIGHT);
          setProfilePic(canvas.toDataURL('image/jpeg', 0.8));
        };
      };
      reader.readAsDataURL(file);
    }
  };

  const saveProfileMeta = (e) => {
    e.preventDefault();
    setFullName(tempName);
    setUsername(tempUser);
    setIsEditingProfile(false);
  };

  const handleLogSession = (e) => {
    e.preventDefault();
    if (!minutes || minutes <= 0) return;
    const todayStr = new Date().toISOString().split('T')[0];
    const xpGained = Math.round(minutes * SUBJECT_MULTIPLIERS[selectedSubject]);
    
    let newStreak = currentStreak;
    let newProgress = rechargeProgress;
    let newFreezes = freezeSlots;

    if (!lastStudyDate) {
      newStreak = 1;
      newProgress = 1;
    } else {
      const today = new Date(); today.setHours(0,0,0,0);
      const lastDate = new Date(lastStudyDate); lastDate.setHours(0,0,0,0);
      const diffDays = Math.round((today - lastDate) / (1000 * 60 * 60 * 24));

      if (diffDays === 1) {
        newStreak += 1;
        newProgress += 1;
        if (newProgress >= 10) {
          if (newFreezes < 2) newFreezes += 1;
          newProgress = 0;
        }
      } else if (diffDays > 1) {
        newStreak = 1;
        newProgress = 1;
      }
    }

    setCurrentStreak(newStreak);
    if (newStreak > maxStreak) setMaxStreak(newStreak);
    setRechargeProgress(newProgress);
    setFreezeSlots(newFreezes);
    setLastStudyDate(todayStr);
    setTotalXP(prev => prev + xpGained);

    setLogs([{ id: Date.now(), date: todayStr, subject: selectedSubject, minutes: parseInt(minutes), xp: xpGained }, ...logs]);
    setMinutes(30);
  };

  const handleLogTest = (e) => {
    e.preventDefault();
    if (!testName || !totalMarks || !obtainedMarks) return;
    setTests([{ id: Date.now(), date: new Date().toISOString().split('T')[0], subject: testSubject, name: testName, total: parseFloat(totalMarks), obtained: parseFloat(obtainedMarks) }, ...tests]);
    setTestName(''); setTotalMarks(''); setObtainedMarks('');
  };

  const getHeatmapData = () => {
    const dailyTotals = {};
    logs.forEach(log => { dailyTotals[log.date] = (dailyTotals[log.date] || 0) + log.minutes; });
    return Object.keys(dailyTotals).map(date => ({ date, count: dailyTotals[date] }));
  };
  
  const getMostStudiedSubject = () => {
    if (logs.length === 0) return "None Logged";
    const map = {}; logs.forEach(l => map[l.subject] = (map[l.subject] || 0) + l.minutes);
    return Object.keys(map).reduce((a, b) => map[a] > map[b] ? a : b);
  };

  const getHighestScoringSubject = () => {
    if (tests.length === 0) return "No Tests Found";
    let topTest = tests[0];
    tests.forEach(t => { if ((t.obtained / t.total) > (topTest.obtained / topTest.total)) topTest = t; });
    return `${topTest.subject} (${topTest.obtained}/${topTest.total})`;
  };

  const getSubjectStats = () => {
    const stats = {};
    TEST_SUBJECT_OPTIONS.forEach(sub => { stats[sub] = { testCount: 0, totalObtained: 0, totalMax: 0 }; });
    tests.forEach(t => { if (stats[t.subject]) { stats[t.subject].testCount++; stats[t.subject].totalObtained += t.obtained; stats[t.subject].totalMax += t.total; } });
    return stats;
  };

  const startDate = new Date();
  startDate.setFullYear(startDate.getFullYear() - 1);

  return (
    <div className="layout-root">
      {/* LEFT SIDEBAR PANEL */}
      <aside className="github-sidebar">
        <div className="avatar-container">
          <label htmlFor="avatar-file-input" className="avatar-label-click">
            {profilePic ? (
              <img src={profilePic} alt="Profile Avatar" className="github-avatar-img" />
            ) : (
              <div className="avatar-upload-fallback">📷 Add Photo</div>
            )}
          </label>
          <input id="avatar-file-input" type="file" accept="image/*" onChange={handleProfilePicChange} style={{ display: 'none' }} />
        </div>

        <div className="profile-identity">
          <h2 className="profile-fullname">{fullName}</h2>
          <p className="profile-username">@{username}</p>
        </div>

        <button className="btn-edit-profile" onClick={() => { setTempName(fullName); setTempUser(username); setIsEditingProfile(true); }}>
          Edit Profile
        </button>
        
        {/* Streak Shield Panel */}
        <div className="freeze-status-card">
          <h4>Streak Freeze Shield</h4>
          <div className="freeze-slots-row">
            <span className={`freeze-bubble ${freezeSlots >= 1 ? 'active-freeze' : 'spent-freeze'}`}>🥶</span>
            <span className={`freeze-bubble ${freezeSlots >= 2 ? 'active-freeze' : 'spent-freeze'}`}>🥶</span>
          </div>
          <p className="freeze-hint">Progress: <span className="text-white font-bold">{rechargeProgress}/10</span> days studied</p>
        </div>

        <div className="sidebar-syllabus-badge-list">
          <h4>Syllabus Node Weights</h4>
          {Object.keys(SUBJECT_MULTIPLIERS).slice(0, 5).map(k => (
            <div key={k} className="node-badge-row"><span>{k.split(' ')[0]}</span><code>x{SUBJECT_MULTIPLIERS[k]}</code></div>
          ))}
        </div>
      </aside>

      {/* RIGHT WORKSPACE AREA */}
      <div className="workspace-container">
        <header className="header-hub">
          <div>
            <h1 className="brand-title">CS Engineering Workspace</h1>
            <p className="subtitle">Core Multi-Tab Analytical Grid System</p>
          </div>
          <div className="level-badge">Lvl {level}</div>
        </header>

        <div className="stats-grid">
          <div className="stat-card streak-active">
            <h3>Current Streak</h3>
            <p className="stat-value highlight">{currentStreak} <span className="stat-label">Days</span></p>
          </div>
          <div className="stat-card streak-max">
            <h3>Max Streak</h3>
            <p className="stat-value max-highlight">{maxStreak} <span className="stat-label">Days</span></p>
          </div>
          <div className="stat-card xp-card">
            <h3>Rank Progression</h3>
            <p className="stat-value">{totalXP} <span className="stat-label">Total XP</span></p>
            <div className="progress-bar-container">
              <div className="progress-bar" style={{ width: `${progressToNextLevel}%` }}></div>
            </div>
          </div>
        </div>

        <nav className="tab-navigation">
          <button className={activeTab === 'home' ? 'active' : ''} data-tab="home" onClick={() => setActiveTab('home')}>📊 Home Dashboard</button>
          <button className={activeTab === 'study' ? 'active' : ''} data-tab="study" onClick={() => setActiveTab('study')}>⏱️ Study Mode</button>
          <button className={activeTab === 'test' ? 'active' : ''} data-tab="test" onClick={() => setActiveTab('test')}>📝 Test Analytics</button>
        </nav>

        <main className="tab-content-area">
          {activeTab === 'home' && (
            <div className="fade-in home-tab-wrapper">
              <div className="summary-matrix-grid">
                <div className="matrix-card">
                  <h4>Total Focus Metric</h4>
                  <p className="matrix-number text-cyan">{totalMinutesStudied.toLocaleString()} <span className="matrix-unit">Mins</span></p>
                </div>
                <div className="matrix-card">
                  <h4>Tests Checked In</h4>
                  <p className="matrix-number text-purple">{tests.length} <span className="matrix-unit">Papers</span></p>
                </div>
                <div className="matrix-card">
                  <h4>Core Focus Subject</h4>
                  <p className="matrix-text-val text-green">{getMostStudiedSubject()}</p>
                </div>
                <div className="matrix-card">
                  <h4>Peak Performance Node</h4>
                  <p className="matrix-text-val text-amber">{getHighestScoringSubject()}</p>
                </div>
              </div>

              <div className="heatmap-section full-width theme-home">
                <div className="github-counter-header">
                  <h2>{totalMinutesStudied.toLocaleString()} minutes studied in the last year</h2>
                </div>
                <p className="section-desc">Each block maps rigorous daily hours dedicated to technical syllabus paths.</p>
                <div className="heatmap-wrapper">
                  <CalendarHeatmap
                    startDate={startDate}
                    endDate={new Date()}
                    values={getHeatmapData()}
                    classForValue={(value) => {
                      if (!value || value.count === 0) return 'color-empty';
                      if (value.count >= 180) return 'color-scale-4';
                      if (value.count >= 120) return 'color-scale-3';
                      if (value.count >= 60) return 'color-scale-2';
                      return 'color-scale-1';
                    }}
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'study' && (
            <div className="study-grid fade-in">
              <div className="logger-section theme-study">
                <h2>Log Target Hours</h2>
                <form onSubmit={handleLogSession} className="logger-form">
                  <div className="form-group">
                    <label>Syllabus Subject Area</label>
                    <select value={selectedSubject} onChange={(e) => setSelectedSubject(e.target.value)}>
                      {Object.keys(SUBJECT_MULTIPLIERS).map(sub => (
                        <option key={sub} value={sub}>{sub} (x{SUBJECT_MULTIPLIERS[sub]})</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Duration Checked In (Minutes)</label>
                    <input type="number" value={minutes} onChange={(e) => setMinutes(e.target.value)} min="1" />
                  </div>
                  <div className="form-group" style={{marginTop: '5px'}}>
                    <button type="submit" className="btn-primary">Lock Session</button>
                  </div>
                </form>
              </div>

              <div className="activity-feed theme-study">
                <h2>Recent Study Records</h2>
                {logs.length === 0 ? <p className="empty-text">No active records logged.</p> : null}
                <ul className="log-list">
                  {logs.slice(0, 6).map(log => (
                    <li key={log.id} className="log-item">
                      <div className="log-details">
                        <strong>{log.subject}</strong>
                        <span>{log.date}</span>
                      </div>
                      <div className="log-stats">
                        <span className="log-mins">{log.minutes} mins</span>
                        <span className="log-xp">+{log.xp} XP</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'test' && (
            <div className="test-grid fade-in">
              <div className="test-form-container theme-test">
                <h2>Add Mock / Sectional Test</h2>
                <form onSubmit={handleLogTest} className="logger-form">
                  <div className="form-group">
                    <label>Subject / Paper Focus</label>
                    <select value={testSubject} onChange={(e) => setTestSubject(e.target.value)}>
                      {TEST_SUBJECT_OPTIONS.map(sub => (
                        <option key={sub} value={sub}>{sub}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Test Name / Series Code</label>
                    <input type="text" placeholder="e.g. Full Syllabus Mock 1" value={testName} onChange={(e) => setTestName(e.target.value)} />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Total Marks</label>
                      <input type="number" placeholder="100" value={totalMarks} onChange={(e) => setTotalMarks(e.target.value)} />
                    </div>
                    <div className="form-group">
                      <label>Obtained Marks</label>
                      <input type="number" step="0.01" placeholder="72.5" value={obtainedMarks} onChange={(e) => setObtainedMarks(e.target.value)} />
                    </div>
                  </div>
                  <div className="form-group" style={{marginTop: '5px'}}>
                    <button type="submit" className="btn-success">Save Performance Card</button>
                  </div>
                </form>
              </div>

              <div className="test-analytics-container theme-test">
                <h2>Subject Metric Sheets ({tests.length} Tests Total)</h2>
                <div className="table-responsive">
                  <table className="analytics-table">
                    <thead>
                      <tr>
                        <th>Syllabus Subject</th>
                        <th>Tests Given</th>
                        <th>Average Score (%)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {TEST_SUBJECT_OPTIONS.map(sub => {
                        const data = getSubjectStats()[sub];
                        const avgPct = data && data.testCount > 0 ? ((data.totalObtained / data.totalMax) * 100).toFixed(1) : '0.0';
                        const isFullPaper = sub === "Full Length Mock Paper";
                        return (
                          <tr key={sub} className={`${data && data.testCount > 0 ? 'active-row' : ''} ${isFullPaper ? 'full-paper-row' : ''}`}>
                            <td>{isFullPaper ? `🏆 ${sub}` : sub}</td>
                            <td className="text-center">{data ? data.testCount : 0}</td>
                            <td className="text-right font-bold" style={{ color: data && data.testCount > 0 ? (isFullPaper ? '#f59e0b' : '#10b981') : '#64748b' }}>
                              {avgPct}%
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* COMPONENT MODAL OVERLAY */}
      {isEditingProfile && (
        <div className="profile-modal-overlay">
          <div className="profile-modal-box">
            <h3>Update Profile Information</h3>
            <form onSubmit={saveProfileMeta}>
              <div className="form-group">
                <label>Display Name</label>
                <input type="text" value={tempName} onChange={(e) => setTempName(e.target.value)} required />
              </div>
              <div className="form-group">
                <label>User Handle</label>
                <input type="text" value={tempUser} onChange={(e) => setTempUser(e.target.value)} required />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn-cancel" onClick={() => setIsEditingProfile(false)}>Cancel</button>
                <button type="submit" className="btn-modal-save">Commit Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}