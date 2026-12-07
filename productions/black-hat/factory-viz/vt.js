// Virtual clock, off until window.__vt.start(); then time moves only by __vt.step(ms). window.__AT, if set, is the date it starts at.
(() => { const R = { now: performance.now.bind(performance), raf: window.requestAnimationFrame.bind(window), st: window.setTimeout.bind(window), si: window.setInterval.bind(window), ct: window.clearTimeout.bind(window), ci: window.clearInterval.bind(window), dn: Date.now };
 let on = false, t = 0, d0 = 0, id = 1e6, rafQ = [], timers = new Map();
 performance.now = () => on ? t : R.now();
 const shift = window.__AT ? window.__AT - R.dn() : 0, RD = Date;
 window.Date = class extends RD { constructor(...a) { if (a.length) super(...a); else super(on ? d0 + t : R.dn() + shift) } static now() { return on ? d0 + t : R.dn() + shift } };
 window.requestAnimationFrame = cb => { if (!on) return R.raf(cb); const i = ++id; rafQ.push([i, cb]); return i };
 window.cancelAnimationFrame = i => { rafQ = rafQ.filter(x => x[0] !== i) };
 window.setTimeout = (cb, ms = 0, ...a) => { if (!on) return R.st(cb, ms, ...a); const i = ++id; timers.set(i, { at: t + (+ms || 0), cb, a }); return i };
 window.setInterval = (cb, ms = 0, ...a) => { if (!on) return R.si(cb, ms, ...a); const i = ++id; timers.set(i, { at: t + (+ms || 1), cb, a, every: +ms || 1 }); return i };
 window.clearTimeout = i => { timers.has(i) ? timers.delete(i) : R.ct(i) }; window.clearInterval = i => { timers.has(i) ? timers.delete(i) : R.ci(i) };
 window.__vt = { start() { t = R.now(); d0 = R.dn() + shift - t; on = true },
  step(ms) { const end = t + ms; for (;;) { let nx = null; for (const [i, x] of timers) if (x.at <= end && (!nx || x.at < nx[1].at)) nx = [i, x]; if (!nx) break; t = nx[1].at; const [i, x] = nx; if (x.every) x.at += x.every; else timers.delete(i); try { typeof x.cb === 'function' ? x.cb(...x.a) : 0 } catch (e) { console.error(e) } }
   t = end; const q = rafQ; rafQ = []; for (const [, cb] of q) { try { cb(t) } catch (e) { console.error(e) } } } };
})();
