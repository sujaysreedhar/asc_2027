/**
 * Builds the star catalogue the hero loads at runtime (the stars behind Earth's limb):
 *   public/sky/stars.bin           naked-eye stars (HYG v3.7), sorted brightest first
 *
 * Run: npm run sky:data   (re-run only if the source catalogues change)
 * Source & licence: HYG (CC BY-SA, astronexus).
 */
import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dataDir = path.join(root, 'scripts/data')
const outDir = path.join(root, 'public/sky')
fs.mkdirSync(outDir, { recursive: true })

const MAG_LIMIT = 6.5 // naked-eye limit under a dark rural sky
const HYG_URL = 'https://raw.githubusercontent.com/astronexus/HYG-Database/main/hyg/v3/hyg_v37.csv.gz'

// ---------- Stars ----------
async function loadHyg() {
  const file = path.join(dataDir, 'hyg_v37.csv.gz')
  if (!fs.existsSync(file)) {
    console.log('Downloading HYG v3.7 …')
    const res = await fetch(HYG_URL)
    if (!res.ok) throw new Error(`HYG download failed: HTTP ${res.status} from ${HYG_URL}`)
    fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()))
  }
  return zlib.gunzipSync(fs.readFileSync(file)).toString('utf8')
}

function parseCsv(text) {
  const lines = text.split('\n')
  const header = lines[0].split(',')
  const idx = (k) => {
    const i = header.indexOf(k)
    if (i < 0) throw new Error(`HYG: column "${k}" missing; the catalogue format changed`)
    return i
  }
  const I = { ra: idx('ra'), dec: idx('dec'), mag: idx('mag'), ci: idx('ci'), proper: idx('proper'), id: idx('id') }
  const rows = []
  for (let n = 1; n < lines.length; n++) {
    if (!lines[n]) continue
    // HYG has no quoted commas in the columns we read, so a plain split is safe.
    const c = lines[n].split(',')
    if (c[I.id] === '0') continue // Sol
    const mag = parseFloat(c[I.mag])
    if (!(mag <= MAG_LIMIT)) continue
    rows.push({ ra: parseFloat(c[I.ra]), dec: parseFloat(c[I.dec]), mag, bv: c[I.ci] === '' ? 0.65 : parseFloat(c[I.ci]), name: c[I.proper] })
  }
  rows.sort((a, b) => a.mag - b.mag)
  return rows
}

function writeStars(rows) {
  // 8 bytes/star: uint16 RA (0..24h), int16 Dec (±90°), int16 mag×1000, int16 B–V×1000
  const buf = Buffer.alloc(8 + rows.length * 8)
  buf.write('ASC1', 0, 'ascii')
  buf.writeUInt32LE(rows.length, 4)
  rows.forEach((s, i) => {
    const o = 8 + i * 8
    buf.writeUInt16LE(Math.round((s.ra / 24) * 65535) % 65536, o)
    buf.writeInt16LE(Math.round((s.dec / 90) * 32767), o + 2)
    buf.writeInt16LE(Math.round(s.mag * 1000), o + 4)
    buf.writeInt16LE(Math.round(Math.max(-0.4, Math.min(2.0, s.bv)) * 1000), o + 6)
  })
  fs.writeFileSync(path.join(outDir, 'stars.bin'), buf)
  const tiers = [4.5, 5.5, 6.5].map((m) => `≤${m}: ${rows.filter((r) => r.mag <= m).length}`)
  console.log(`stars.bin  ${rows.length} stars (${tiers.join(', ')}), ${buf.length} bytes`)
}

const rows = parseCsv(await loadHyg())
writeStars(rows)
