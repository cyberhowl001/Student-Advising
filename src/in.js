
    // CONFIG: Change these if you want different intervals
    const THREE_MONTHS_MS = 90 * 24 * 60 * 60 * 1000; // Using 90 days as "3 months"
    
    const statusEl = document.getElementById('status');
    const nextLabelEl = document.getElementById('nextLabel');
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    // Get or set start date
    function getStartDate() {
      let start = localStorage.getItem('semesterStartDate');
      if (!start) {
        start = Date.now();
        localStorage.setItem('semesterStartDate', start);
      }
      return parseInt(start);
    }

    function updateDisplay() {
      const startDate = getStartDate();
      const now = Date.now();
      const elapsed = now - startDate;

      let targetDate, currentStatus, nextLabel;

      if (elapsed < THREE_MONTHS_MS) {
        // Phase 1: Waiting for First Semester
        currentStatus = "Pre-Semester";
        targetDate = startDate + THREE_MONTHS_MS;
        nextLabel = "Countdown to First Semester";
      } else if (elapsed < THREE_MONTHS_MS * 2) {
        // Phase 2: First Semester
        currentStatus = "First Semester";
        targetDate = startDate + THREE_MONTHS_MS * 2;
        nextLabel = "Countdown to Second Semester";
      } else {
        // Phase 3: Second Semester and beyond
        currentStatus = "Second Semester";
        targetDate = null; // No more countdowns
        nextLabel = "Semester cycle complete";
      }

      statusEl.textContent = currentStatus;
      nextLabelEl.textContent = nextLabel;

      if (targetDate) {
        const remaining = targetDate - now;
        if (remaining > 0) {
          const days = Math.floor(remaining / (1000 * 60 * 60 * 24));
          const hours = Math.floor((remaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
          const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
          const seconds = Math.floor((remaining % (1000 * 60)) / 1000);

          daysEl.textContent = days;
          hoursEl.textContent = hours;
          minutesEl.textContent = minutes;
          secondsEl.textContent = seconds;
        } else {
          // Time just hit, update on next tick
          daysEl.textContent = 0;
          hoursEl.textContent = 0;
          minutesEl.textContent = 0;
          secondsEl.textContent = 0;
        }
      } else {
        daysEl.textContent = 0;
        hoursEl.textContent = 0;
        minutesEl.textContent = 0;
        secondsEl.textContent = 0;
      }
    }

    function resetTimer() {
      if (confirm("Reset the start date to now? This will restart the 3-month cycles.")) {
        localStorage.setItem('semesterStartDate', Date.now());
        updateDisplay();
      }
    }

    // Update every second
    setInterval(updateDisplay, 1000);
    updateDisplay(); // Initial run



    // schedule
  // --- State ---
  let schedules = JSON.parse(localStorage.getItem('mySchedules') || '[]');
  let alerted = new Set(); // track IDs we already alerted for
  
  // --- Elements ---
  const titleEl = document.getElementById('title');
  const dateEl = document.getElementById('date');
  const timeEl = document.getElementById('time');
  const descEl = document.getElementById('desc');
  const addBtn = document.getElementById('addBtn');
  const listEl = document.getElementById('list');
  const toastEl = document.getElementById('toast');
  const clockEl = document.getElementById('clock');
  
  // Set default date = today
  dateEl.valueAsDate = new Date();
  
  // Ask for notification permission on first user click
  document.body.addEventListener('click', () => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, { once: true });
  
  // --- Functions ---
  function save() {
    localStorage.setItem('mySchedules', JSON.stringify(schedules));
  }
  
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    setTimeout(() => toastEl.classList.remove('show'), 3000);
  }
  
  function beep() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.value = 880;
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      osc.start();
      osc.stop(ctx.currentTime + 0.15);
    } catch(e) {}
  }
  
  function addSchedule() {
    const title = titleEl.value.trim();
    const date = dateEl.value;
    const time = timeEl.value;
    
    if (!title || !date || !time) {
      showToast('Fill title, date, and time');
      return;
    }
    
    const dateTime = new Date(`${date}T${time}`);
    if (dateTime < new Date()) {
      showToast('Time is in the past');
      return;
    }
    
    schedules.push({
      id: Date.now() + Math.random(),
      title,
      desc: descEl.value.trim(),
      dateTime: dateTime.toISOString()
    });
    
    save();
    render();
    titleEl.value = '';
    descEl.value = '';
    timeEl.value = '';
    titleEl.focus();
  }
  
  function deleteSchedule(id) {
    schedules = schedules.filter(s => s.id !== id);
    alerted.delete(id);
    save();
    render();
  }
  
  function render() {
    const now = new Date();
    // Sort by time, upcoming first
    schedules.sort((a,b) => new Date(a.dateTime) - new Date(b.dateTime));
    
    if (schedules.length === 0) {
      listEl.innerHTML = `<div class="empty">No schedules yet. Add one above.</div>`;
      return;
    }
    
    listEl.innerHTML = schedules.map(s => {
      const dt = new Date(s.dateTime);
      const isPast = dt < now;
      const timeStr = dt.toLocaleString('en-US', {
        weekday: 'short', 
        month: 'short', 
        day: 'numeric',
        hour: 'numeric', 
        minute: '2-digit'
      });
      
      return `
        <div class="item ${isPast ? 'past' : ''}">
          <div class="item-left">
            <div class="item-title">${s.title}</div>
            <div class="item-time">${timeStr}</div>
            ${s.desc ? `<div class="item-desc">${s.desc}</div>` : ''}
          </div>
          <div class="item-actions">
            <button class="btn-sm btn-del" onclick="deleteSchedule(${s.id})">Delete</button>
          </div>
        </div>
      `;
    }).join('');
  }
  
  // Make deleteSchedule global for onclick
  window.deleteSchedule = deleteSchedule;
  
  function updateClock() {
    clockEl.textContent = new Date().toLocaleString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      second: '2-digit'
    });
  }
  
  function checkAlerts() {
    const now = new Date();
    schedules.forEach(s => {
      if (alerted.has(s.id)) return;
      
      const scheduleTime = new Date(s.dateTime);
      const diff = scheduleTime - now;
      
      // Alert if time passed within last 60s
      if (diff <= 0 && diff > -60000) {
        alerted.add(s.id);
        showToast(`⏰ ${s.title}`);
        beep();
        
        if ('Notification' in window && Notification.permission === 'granted') {
          new Notification('Schedule Alert', {
            body: `${s.title}\n${s.desc || 'Your scheduled time is now'}`,
            tag: s.id // prevents duplicate notifications
          });
        }
      }
    });
  }
  
  // --- Init ---
  addBtn.addEventListener('click', addSchedule);
  render();
  updateClock();
  setInterval(updateClock, 1000);
  setInterval(checkAlerts, 1000);
  setInterval(render, 30000); // refresh past styling every 30s

  