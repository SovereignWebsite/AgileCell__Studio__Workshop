// F-0022 composer promo: timeline data for both parts (draft v1). Times in seconds of film time.
// The composer is not named here: the end cards carry a placeholder until his consent is recorded.
// Every caption is our framing or a fact with its source in ../CLAIMS.md (C-numbers).
// Images are his own published photos, video thumbnails and film posters, and captures of the site we made for him;
// they live outside git (see ../BRIEF.md, Assets) and are loaded from ?assets=.
window.PARTS = {
  a: {
    title: 'Composer and arranger (promo, part a)',
    size: [1080, 1920], fps: 30, duration: 41,
    audio: 'audio-a.js',            // WF 2M14 Big Finale, 95 s to 136 s of his SoundCloud upload (C9)
    shots: [
      { a: 0,    b: 2.7,  kind: 'intro' },
      { a: 2.7,  b: 7.6,  kind: 'full',   img: 'portrait-900.jpg', fx: 0.62, fy: 0.42, z: [1.06, 1.16] },
      { a: 7.6,  b: 13.0, kind: 'posters', imgs: ['poster-1.jpg', 'poster-2.jpg', 'poster-3.jpg'] },
      { a: 13.0, b: 18.6, kind: 'panel',  img: 'conducting.jpg', crop: [0.40, 0, 0.56, 1], z: [1.0, 1.12], fx: 0.6, fy: 0.45 },
      { a: 18.6, b: 24.0, kind: 'stack',  imgs: ['orchestra-legends.jpg', 'orchestra-oboe.jpg', 'orchestra-bond.jpg'] },
      { a: 24.0, b: 27.0, kind: 'full',   img: 'studio-desk-1600.jpg', fx: 0.70, fy: 0.5, z: [1.0, 1.1] },
      { a: 27.0, b: 30.0, kind: 'panel',  img: 'synth-three-frames.jpg', crop: [0.3417, 0, 0.3166, 1], z: [1.0, 1.06], fx: 0.5, fy: 0.5 },
      { a: 30.0, b: 35.2, kind: 'phone',  img: 'site-home.jpg', scroll: [1500, 4800] },
      { a: 35.2, b: 41,   kind: 'end' }
    ],
    captions: [
      { a: 0.6,  b: 2.6,  kicker: 'Composer · Arranger' },
      { a: 3.1,  b: 7.4,  main: 'A composer', sub: 'Concert, film, television, radio and new media', src: 'C1' },
      { a: 8.0,  b: 12.8, main: 'Music for the screen', sub: 'The Bay · War Flowers · The Gauntlet', src: 'C2' },
      { a: 13.4, b: 18.4, main: 'An arranger', sub: 'He takes a song and writes it out for a full orchestra, then conducts it', src: 'C3' },
      { a: 19.0, b: 23.8, main: 'Film themes, played live', sub: 'Legends Of The Fall · Morricone · Live And Let Die', src: 'C4' },
      { a: 24.3, b: 29.8, main: 'His own studio', sub: 'Synths, bass and three iPhones: no crew', src: 'C5' },
      { a: 30.4, b: 35.0, main: 'Every work, in one place', sub: 'His films, cues, suite and 18 videos', src: 'C6' }
    ],
    credit: { a: 2.9, b: 9.5, text: '♪ WF 2M14 Big Finale (2011), his own cue' },
    end: { role: 'Composer · Arranger', line: 'Music: WF 2M14 Big Finale (2011), from his SoundCloud' }
  },
  b: {
    title: 'Sognando Anita (video clip, part b)',
    size: [1920, 1080], fps: 30, duration: 65,
    audio: 'audio-b.js',            // Suite #3, 4th movement, Sognando Anita, 136 s to 201 s of his SoundCloud upload (C10)
    shots: [
      { a: 0,    b: 6.0,  kind: 'intro' },
      { a: 6.0,  b: 14.0, kind: 'bg', img: 'studio-desk-scope-1800.jpg', fx: 0.6, fy: 0.5, z: [1.0, 1.1] },
      { a: 14.0, b: 22.0, kind: 'bg', img: 'orchestra-oboe.jpg', fx: 0.5, fy: 0.5, z: [1.04, 1.14] },
      { a: 22.0, b: 30.0, kind: 'bgside', img: 'portrait-900.jpg', fx: 0.6, fy: 0.4, z: [1.0, 1.08] },
      { a: 30.0, b: 38.0, kind: 'bg', img: 'conducting.jpg', fx: 0.62, fy: 0.45, z: [1.0, 1.12] },
      { a: 38.0, b: 46.0, kind: 'bg', img: 'orchestra-legends.jpg', fx: 0.5, fy: 0.5, z: [1.1, 1.0] },
      { a: 46.0, b: 53.0, kind: 'bg', img: 'studio-bass-1600.jpg', fx: 0.72, fy: 0.45, z: [1.0, 1.1] },
      { a: 53.0, b: 59.5, kind: 'bg', img: 'orchestra-bond.jpg', fx: 0.5, fy: 0.5, z: [1.0, 1.1] },
      { a: 59.5, b: 65,   kind: 'end' }
    ],
    captions: [
      { a: 0.8, b: 5.6, title: 'Sognando Anita', sub: 'Suite #3 · 4th movement', src: 'C10' },
      { a: 6.6, b: 12.0, lower: 'Sognando Anita · Suite #3, 4th movement · 2011', src: 'C10' }
    ],
    end: { role: 'Composer · Arranger', line: 'Suite #3, 4th movement: Sognando Anita (2011), from his SoundCloud' }
  }
};
