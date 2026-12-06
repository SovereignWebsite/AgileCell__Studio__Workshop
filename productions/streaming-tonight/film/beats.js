// Timeline data for "Streaming tonight" (draft v0.1). Times in seconds.
// Every caption is either our own framing or a fact the page itself states.
// No title, poster or list detail from the page is written here (see BRIEF.md, Rights).
window.FILM = {
  version: 'v0.1',
  duration: 41,
  fps: 30,
  size: [1080, 1920],
  // Ribbon wipes (four bands in the four services' chart colours); content cuts at mid.
  wipes: [19.8, 31.6, 35.4],
  captions: [
    { a: 5.8,  b: 9.0,  main: 'Top 20 films and series', sub: 'Every service. Both countries.', hl: ['20'] },
    { a: 9.0,  b: 13.3, main: 'Scroll the lists', hl: ['lists'] },
    { a: 13.3, b: 15.2, main: '...and Portugal', sub: 'Same four services', hl: ['Portugal'] },
    { a: 15.2, b: 16.7, main: 'Tap a title', hl: ['title'] },
    { a: 16.7, b: 19.6, main: 'Get the details', hl: ['details'] },
    { a: 19.9, b: 22.6, main: 'Filter it. The charts redraw.', hl: ['charts'] },
    { a: 22.6, b: 24.4, main: 'Compare the services', sub: 'Average TMDB rating by service', hl: ['Compare'] },
    { a: 24.4, b: 26.4, main: 'Pivot it', sub: 'Genre by service, all in the browser', hl: ['Pivot'] },
    { a: 26.4, b: 28.4, main: 'Ask it in SQL', sub: 'SQLite, running in your browser', hl: ['SQL'] },
    { a: 28.4, b: 31.4, main: 'Answers in milliseconds', sub: 'Nothing leaves the page', hl: ['milliseconds'] },
    { a: 31.7, b: 35.2, main: 'Version and data-read time, on the page', sub: 'Read from TMDB when the site was built', hl: ['data-read', 'time,'] }
  ],
  // Beat table for the audio agent (mirrored in SCRIPT.md).
  beats: [
    { a: 0.0,  b: 2.2,  name: 'Hook' },
    { a: 2.2,  b: 5.8,  name: 'Four services, two countries, one page' },
    { a: 5.8,  b: 9.0,  name: 'The page' },
    { a: 9.0,  b: 13.3, name: 'The lists, United Kingdom' },
    { a: 13.3, b: 15.2, name: 'Portugal' },
    { a: 15.2, b: 19.8, name: 'Details' },
    { a: 19.8, b: 26.4, name: 'Explore: filter, charts, pivot' },
    { a: 26.4, b: 31.6, name: 'SQL in the browser' },
    { a: 31.6, b: 35.4, name: 'Proof it is live' },
    { a: 35.4, b: 41.0, name: 'End card' }
  ]
};
