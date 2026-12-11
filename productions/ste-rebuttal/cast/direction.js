/* direction.js: v2 direction for the STE rebuttal reel (factory-viz, 11 Dec 2026, on Dinis's ask that the characters
 * speak, move a lot more and take part in the story). Turns timeline.json (beats and spoken lines, from
 * tools/build_timeline.py) into the presenters library's camera shots, cues and mouth tracks.
 *
 * Each beat: who is on stage and where they stand; a figure new to the stage walks in from the side, one already on it
 * walks to its new mark. Each line: the speaker's mouth follows its clip (speak, with the line's mouth cues), the
 * speaker gestures on the words, the others turn to look at the speaker and react. Characters only: no numbers. */

const Z = -0.5
// marks per scene: [x, z]; the first id is on the left
const STAGE = {
  verdict:    { agent: [-0.95, Z], conductor: [0.95, Z] },
  origin:     { agent: [-0.95, Z], researcher: [0.95, Z] },
  test:       { agent: [-0.95, Z], researcher: [0.95, Z] },
  bars:       { agent: [-0.95, Z], researcher: [0.95, Z] },
  tie:        { agent: [-0.95, Z], researcher: [0.95, Z] },
  invent:     { agent: [-0.95, Z], researcher: [0.95, Z] },
  slip:       { agent: [-0.95, Z], researcher: [0.95, Z] },
  graph:      { researcher: [-0.95, Z], owl: [0.95, Z] },
  writers:    { agent: [-0.95, Z], conductor: [0.95, Z] },
  ontologist: { agent: [-0.95, Z], owl: [0.95, Z] },
  limits:     { researcher: [-0.95, Z], conductor: [0.95, Z] },
  close:      { agent: [-2.2, Z], researcher: [-0.75, Z], conductor: [0.75, Z], owl: [2.2, Z] },
}
const DIST = { close: 7.4 }

// what the speaker does on its line (fractions of the line) and how the others react
const ACT = {
  v01: { say: [[0.05, 'think', { dur: 1.8 }], [0.55, 'expression', { name: 'sceptical', dur: 2.4 }], [0.72, 'shake', { times: 2 }]], hear: [[0.2, 'lookAt'], [0.75, 'nod']] },
  v02: { say: [[0.0, 'present', { dur: 1.8 }], [0.55, 'thumbsUp', { dur: 1.6 }], [0.1, 'expression', { name: 'smile', dur: 2.6 }]], hear: [[0.05, 'lookAt'], [0.6, 'nod']] },
  v03: { say: [[0.05, 'present', { dur: 2.4 }], [0.6, 'nod']], hear: [[0.05, 'lookAt'], [0.5, 'expression', { name: 'thinking', dur: 2.5 }]] },
  v04: { say: [[0.05, 'tilt'], [0.55, 'count', { dur: 2.4 }]], hear: [[0.0, 'lookAt'], [0.45, 'nod']] },
  v05: { say: [[0.05, 'pointAt', { target: [0, 2.6, 1.5], dur: 2.4 }], [0.7, 'nod']], hear: [[0.1, 'lookAt'], [0.55, 'expression', { name: 'surprised', dur: 1.8 }]] },
  v06: { say: [[0.1, 'shrug'], [0.1, 'expression', { name: 'sceptical', dur: 2.6 }], [0.7, 'shake']], hear: [[0.05, 'lookAt'], [0.6, 'nod', { times: 2 }]] },
  v07: { say: [[0.0, 'doubleTake'], [0.1, 'expression', { name: 'surprised', dur: 2.2 }], [0.6, 'holdUp', { dur: 1.8 }]], hear: [[0.05, 'lookAt'], [0.55, 'expression', { name: 'concerned', dur: 2.2 }], [0.7, 'shake']] },
  v08: { say: [[0.05, 'openPalms', { dur: 2 }], [0.6, 'expression', { name: 'concerned', dur: 1.8 }]], hear: [[0.05, 'lookAt'], [0.45, 'facepalm', { dur: 2.2 }]] },
  v09: { say: [[0.05, 'pointAt', { target: [0, 2.6, 1.5], dur: 2.2 }], [0.55, 'shake', { times: 2 }], [0.55, 'expression', { name: 'concerned', dur: 2 }]], hear: [[0.05, 'lookAt'], [0.6, 'tilt']] },
  v10: { say: [[0.0, 'think', { dur: 1.2 }], [0.4, 'thumbsUp', { dur: 1.8 }], [0.4, 'expression', { name: 'delighted', dur: 2.4 }]], hear: [[0.05, 'lookAt'], [0.55, 'nod', { times: 2 }], [0.55, 'expression', { name: 'smile', dur: 2 }]] },
  v11: { say: [[0.0, 'wingFlap', { times: 3 }], [0.45, 'expression', { name: 'smile', dur: 2.4 }], [0.6, 'nod', { times: 2 }]], hear: [[0.05, 'lookAt'], [0.5, 'expression', { name: 'delighted', dur: 2.2 }]] },
  v12: { say: [[0.05, 'tilt'], [0.1, 'expression', { name: 'concerned', dur: 1.8 }], [0.65, 'nod']], hear: [[0.05, 'lookAt'], [0.6, 'nod']] },
  v13: { say: [[0.05, 'openPalms', { dur: 2 }], [0.45, 'count', { dur: 2.6 }]], hear: [[0.05, 'lookAt'], [0.6, 'nod']] },
  v14: { say: [[0.0, 'present', { dur: 2.2 }], [0.45, 'expression', { name: 'smile', dur: 3 }]], hear: [[0.0, 'lookAt'], [0.5, 'nod']], end: [[0.15, 'wave'], [0.9, 'celebrate']] },
}

export function direct(TL) {
  const camera = [], cues = [], tracks = {}
  let onStage = {}
  for (const b of TL.beats) {
    const marks = STAGE[b.scene], ids = Object.keys(marks), dist = DIST[b.scene] || 5.4
    camera.push({ t: b.at, cut: true, focus: ids, dist, h: 0.6, lh: 0.5, only: ids })
    camera.push({ t: b.at + b.len * 0.98, focus: ids, dist: dist * 0.93, h: 0.6, lh: 0.5, only: ids })
    for (const id of ids) {
      const to = marks[id]
      if (!onStage[id]) { // walk in from its side of the stage
        const side = to[0] < 0 ? -1 : 1
        cues.push({ t: +(b.at).toFixed(3), who: id, do: 'place', to: [to[0] + side * 2.4, Z], yaw: -side * 90 })
        cues.push({ t: +(b.at + 0.02).toFixed(3), who: id, do: 'walk', to, speed: 1.9 })
      } else if (onStage[id][0] !== to[0]) cues.push({ t: +(b.at + 0.05).toFixed(3), who: id, do: 'walk', to, speed: 1.9 })
    }
    onStage = {}; for (const id of ids) onStage[id] = marks[id]
  }
  const sceneOf = (t) => { let s = TL.beats[0]; for (const b of TL.beats) if (b.at <= t) s = b; return s }
  for (const ln of TL.lines) {
    tracks[ln.id] = { mouthCues: ln.mouth }
    cues.push({ t: ln.at, who: ln.who, do: 'speak', track: ln.id, offset: 0, dur: ln.dur })
    const act = ACT[ln.id] || {}, b = sceneOf(ln.at + 0.01), marks = STAGE[b.scene]
    const sp = marks[ln.who] || [0, Z]
    for (const [f, mv, p] of act.say || []) cues.push({ t: +(ln.at + ln.dur * f).toFixed(3), who: ln.who, do: mv, ...(p || {}) })
    for (const id of Object.keys(marks)) {
      if (id === ln.who) continue
      for (const [f, mv, p] of act.hear || []) {
        const extra = mv === 'lookAt' ? { target: [sp[0], 1.4, sp[1]], dur: ln.dur * 0.9 } : {}
        cues.push({ t: +(ln.at + ln.dur * f).toFixed(3), who: id, do: mv, ...extra, ...(p || {}) })
      }
    }
    if (act.end) for (const [f, mv] of act.end) cues.push({ t: +(ln.at + ln.dur + (TL.duration - ln.at - ln.dur) * f).toFixed(3), who: 'all', do: mv, stagger: 0.12 })
  }
  cues.sort((a, b) => a.t - b.t)
  return { camera, cues, tracks }
}
