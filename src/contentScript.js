(() => {
  const OFFSET = 5;
  const DELAY = 100;
  const MODAL_ID = 'yDmH0d';

  const JS = {
    startTime: 'B4GDSd',
    endTime: 'XCHdmd',
    whitespace: 'uxAMZ',
    titleOuter: 'GYcwYe',
    titleInner: 'vhZMvf',
    timeslotExpand: 'TAmOZ',
  };

  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const $ = name => document.querySelector(`[jsname="${name}"]`);

  function addMinutes(ical, mins) {
    const s = ical.substring(1);
    let h = parseInt(s.substring(0, 2), 10);
    let m = parseInt(s.substring(2, 4), 10);
    const sec = s.substring(4, 6);
    m += mins;
    if (m >= 60) { h++; m -= 60; }
    return 'T' + String(h).padStart(2, '0') + String(m).padStart(2, '0') + sec;
  }

  function mutateTime(el, ical) {
    el.setAttribute('data-ical', ical);
    const input = el.querySelector('input');
    if (input) {
      input.setAttribute('data-initial-value', ical);
      input.click();
    }
  }

  async function clickOut() {
    const ws = $(JS.whitespace);
    if (ws) {
      ws.dispatchEvent(new MouseEvent('mousedown'));
      ws.dispatchEvent(new MouseEvent('mouseup'));
    }
    await sleep(DELAY);
  }

  async function shift() {
    await sleep(DELAY);

    const expandBtn = $(JS.timeslotExpand)?.querySelector('button');
    if (expandBtn) expandBtn.click();
    await sleep(DELAY + 100);

    // Only shift for "Event" type — skip Task, Out of office, Appointment
    const activeTab = document.querySelector('[role="tab"][aria-selected="true"]');
    if (!activeTab || !activeTab.textContent.includes('Event')) return;

    const startEl = $(JS.startTime);
    if (!startEl) return;

    const startIcal = startEl.getAttribute('data-ical');
    if (!startIcal) return;

    // Save end time before shifting — Google will auto-adjust it to
    // preserve duration, so we restore it afterward.
    const endEl = $(JS.endTime);
    const endIcal = endEl?.getAttribute('data-ical');

    // Shift start time
    mutateTime(startEl, addMinutes(startIcal, OFFSET));
    await sleep(DELAY);
    await clickOut();

    // Restore end time (Google moved it +5 to preserve duration)
    if (endEl && endIcal) {
      mutateTime(endEl, endIcal);
      await sleep(DELAY);
      await clickOut();
    }

    // Refocus title
    const title = $(JS.titleOuter)
      ?.querySelector(`[jsname="${JS.titleInner}"]`)
      ?.querySelector('input');
    if (title) title.focus();
  }

  const modal = document.getElementById(MODAL_ID);
  if (!modal) return;

  let open = false;
  new MutationObserver(() => {
    const visible = modal.children.length > 0;
    if (visible && !open) {
      open = true;
      shift();
    } else if (!visible) {
      open = false;
    }
  }).observe(modal, { childList: true, subtree: true });
})();
