# Sunfold

Explore the shadow of a one-metre vertical post on level ground. Open
`index.html` in a browser. No install, build, or internet connection required.

Try 45° N at noon on an equinox. The shadow reaches the first ring, due north.
Move south to 45° S and it flips direction. At 70° N in December the sun
stays below the horizon all day.

The dial uses local solar time, with noon at the solar meridian. It approximates
solar declination as 0° at either equinox and ±23.44° at the solstices.
The shadow is the opposite horizontal solar vector divided by its vertical
component. The drawing clips at three metres while the readout shows full
length. Terrain and atmospheric refraction are ignored.

Run the geometry tests with `node --test sun.test.js` on Node.js 20 or later.
