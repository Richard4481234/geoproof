# three.js r128 (self-hosted)

`three.min.js` is the unmodified `build/three.min.js` from the npm package `three@0.128.0` (three.js release r128,
MIT licence, see `LICENSE`). It used to load from cdnjs.cloudflare.com without an integrity check; serving it from
this site removes that third-party dependency and works offline and behind filters that block CDNs.

SHA-256: 9274bbcec8d96168626c732b5d31c775aa8cfb7eaa0599bec0c175908a2c1ce2

Used by: ArchimedesRatio-Visual.html, EulerPolyhedra-Visual.html, PlatonicSolids-Visual.html, SpaceDiagonal-Visual.html.
To update: `npm pack three@<version>`, copy `build/three.min.js` and `LICENSE` here, update the hash, and re-run the
3-D page tests (tests/e2e/labs.spec.mjs in the knovay repository).
