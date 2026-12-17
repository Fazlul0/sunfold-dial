const test = require('node:test')
const assert = require('node:assert/strict')
const shadow = require('./sun')

test('overhead equinox sun at the equator', () => {
  const {x,y,altitude} = shadow(0,0,12)
  assert.equal(Math.hypot(x,y),0)
  assert.equal(altitude,90)
})

test('noon shadow at 45 degrees is one metre and points poleward', () => {
  assert.ok(Math.abs(shadow(45,0,12).y + 1) < 1e-9)
  assert.ok(Math.abs(shadow(-45,0,12).y - 1) < 1e-9)
})

test('shadow moves from west to east', () => {
  assert.ok(shadow(24,0,9).x < 0)
  assert.ok(shadow(24,0,15).x > 0)
})

test('horizon and polar night have no shadow', () => {
  assert.equal(shadow(0,0,6),null)
  assert.equal(shadow(70,-23.44,12),null)
  assert.ok(shadow(70,23.44,0))
})
