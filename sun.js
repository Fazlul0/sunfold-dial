// Sun vector in the local east, north, up coordinate system.
function shadow(latitude, declination, hour) {
  const rad = Math.PI / 180
  const p = latitude * rad, d = declination * rad, h = (hour - 12) * 15 * rad
  const east = -Math.cos(d) * Math.sin(h)
  const north = Math.cos(p) * Math.sin(d) - Math.sin(p) * Math.cos(d) * Math.cos(h)
  const up = Math.sin(p) * Math.sin(d) + Math.cos(p) * Math.cos(d) * Math.cos(h)
  if (up < 1e-10) return null
  return { x: -east / up, y: north / up, altitude: Math.asin(Math.min(1, up)) / rad }
}

if (typeof module !== 'undefined') module.exports = shadow
