(function () {
  const cfg = window.WEDDING_CONFIG || {};

  // Populate text bindings [data-bind="..."]
  function getPath(obj, path) {
    return path.split('.').reduce((acc, k) => (acc && acc[k] !== undefined ? acc[k] : ''), obj);
  }
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-bind]').forEach(el => {
      const val = getPath(cfg, el.getAttribute('data-bind'));
      if (val) el.textContent = val;
    });

    // Scroll reveal observer
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

    // Start countdowns if present
    startCountdowns();
  });

  function startCountdowns() {
    const target = new Date(cfg.weddingDateISO || "2027-02-14T18:00:00+05:30").getTime();
    function tick() {
      const diff = Math.max(0, target - Date.now());
      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const m = Math.floor((diff / (1000 * 60)) % 60);
      const s = Math.floor((diff / 1000) % 60);
      document.querySelectorAll('[data-cd="days"]').forEach(el => el.textContent = String(d).padStart(2, '0'));
      document.querySelectorAll('[data-cd="hours"]').forEach(el => el.textContent = String(h).padStart(2, '0'));
      document.querySelectorAll('[data-cd="mins"]').forEach(el => el.textContent = String(m).padStart(2, '0'));
      document.querySelectorAll('[data-cd="secs"]').forEach(el => el.textContent = String(s).padStart(2, '0'));
    }
    tick();
    setInterval(tick, 1000);
  }

  // Calendar helpers
  window.WeddingUtils = {
    getGoogleCalendarUrl: function () {
      const title = encodeURIComponent((cfg.couple?.displayNames || "Sejal & Vibhor") + " Wedding");
      const details = encodeURIComponent("We can't wait to celebrate with you! Details: " + (cfg.couple?.domain || "https://sejalvibhor.in"));
      const location = encodeURIComponent((cfg.primaryVenue || "") + ", " + (cfg.weddingCity || ""));
      const start = new Date(cfg.weddingDateISO || "2027-02-14T18:00:00+05:30");
      const end = new Date(start.getTime() + 5 * 60 * 60 * 1000);
      const fmt = dt => dt.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
      return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${fmt(start)}/${fmt(end)}&details=${details}&location=${location}`;
    },

    downloadICS: function () {
      const start = new Date(cfg.weddingDateISO || "2027-02-14T18:00:00+05:30");
      const end = new Date(start.getTime() + 5 * 60 * 60 * 1000);
      const fmt = dt => dt.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
      const ics = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//SejalVibhor//Wedding//EN",
        "BEGIN:VEVENT",
        "DTSTART:" + fmt(start),
        "DTEND:" + fmt(end),
        "SUMMARY:" + (cfg.couple?.displayNames || "Sejal & Vibhor") + " Wedding",
        "LOCATION:" + (cfg.primaryVenue || "") + ", " + (cfg.weddingCity || ""),
        "DESCRIPTION:Full wedding schedule and RSVP at " + (cfg.couple?.domain || "https://sejalvibhor.in"),
        "END:VEVENT",
        "END:VCALENDAR"
      ].join("\r\n");
      const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Sejal-Vibhor-Wedding.ics";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    },

    // Gentle optional background chime/audio helper (works even before user adds music.mp3!)
    initMusicToggle: function (btnId) {
      const btn = document.getElementById(btnId);
      if (!btn) return;
      let playing = false;
      let audio = null;
      let audioCtx = null;
      let chimeTimer = null;

      function playGentleChime() {
        try {
          if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
          const notes = [261.63, 329.63, 392.00, 523.25, 392.00, 329.63]; // soft C major pentatonic vibe
          let idx = 0;
          const strike = () => {
            if (!playing) return;
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(notes[idx % notes.length], audioCtx.currentTime);
            gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.045, audioCtx.currentTime + 0.08);
            gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.8);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start();
            osc.stop(audioCtx.currentTime + 1.9);
            idx++;
          };
          strike();
          chimeTimer = setInterval(strike, 1700);
        } catch (e) {}
      }

      const startAudio = () => {
        if (playing) return;
        playing = true;
        btn.innerHTML = "🔊 Music On";
        if (!audio && cfg.musicUrl) {
          audio = new Audio(cfg.musicUrl);
          audio.loop = true;
          audio.play().catch(() => {
            // Fallback to soft ambient chime if assets/music.mp3 hasn't been uploaded yet
            playGentleChime();
          });
        } else if (audio) {
          audio.play().catch(() => playGentleChime());
        } else {
          playGentleChime();
        }
      };

      const stopAudio = () => {
        playing = false;
        btn.innerHTML = "🔇 Music Off";
        if (audio) audio.pause();
        if (chimeTimer) clearInterval(chimeTimer);
      };

      btn.addEventListener("click", () => (playing ? stopAudio() : startAudio()));
      return { startAudio, stopAudio };
    }
  };
})();
