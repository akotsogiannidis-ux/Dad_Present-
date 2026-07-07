/* Live countdown to Dad's birthday (July 13 by default, see content.js) */
(function () {
  const el = document.getElementById("countdown-root");
  if (!el) return;

  function nextBirthday() {
    const now = new Date();
    const year = now.getFullYear();
    let target = new Date(year, PROFILE.birthdayMonthIndex, PROFILE.birthdayDay, 0, 0, 0);
    // if the birthday already passed today, roll to next year
    const endOfBirthday = new Date(year, PROFILE.birthdayMonthIndex, PROFILE.birthdayDay, 23, 59, 59);
    if (now > endOfBirthday) {
      target = new Date(year + 1, PROFILE.birthdayMonthIndex, PROFILE.birthdayDay, 0, 0, 0);
    }
    return target;
  }

  function isBirthdayToday() {
    const now = new Date();
    return (
      now.getMonth() === PROFILE.birthdayMonthIndex &&
      now.getDate() === PROFILE.birthdayDay
    );
  }

  function render() {
    if (isBirthdayToday()) {
      el.innerHTML = `<div class="birthday-banner">🎉 It's ${PROFILE.dadName}'s Birthday Today! 🎉</div>
        <button class="celebrate-btn" id="celebrate-btn">Celebrate 🎊</button>`;
      const btn = document.getElementById("celebrate-btn");
      if (btn && window.launchConfetti) {
        btn.addEventListener("click", window.launchConfetti);
        window.launchConfetti();
      }
      return;
    }

    const target = nextBirthday();

    function tick() {
      const now = new Date();
      const diff = target - now;
      if (diff <= 0) {
        render();
        return;
      }
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      el.innerHTML = `
        <div class="countdown">
          <div class="countdown-unit"><div class="num">${days}</div><div class="label">Days</div></div>
          <div class="countdown-unit"><div class="num">${hours}</div><div class="label">Hours</div></div>
          <div class="countdown-unit"><div class="num">${minutes}</div><div class="label">Minutes</div></div>
          <div class="countdown-unit"><div class="num">${seconds}</div><div class="label">Seconds</div></div>
        </div>
        <p style="margin-top:18px;color:var(--text-dim);font-size:0.95rem;">until ${PROFILE.dadName}'s birthday 🎂</p>
      `;
    }

    tick();
    setInterval(tick, 1000);
  }

  render();
})();
