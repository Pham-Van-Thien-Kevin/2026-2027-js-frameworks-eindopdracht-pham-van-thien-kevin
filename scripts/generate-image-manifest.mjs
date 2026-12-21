import { readdirSync, writeFileSync } from 'node:fs'

const IMAGE_DIR = new URL('../public/images/chairs/', import.meta.url)
const OUTPUT_FILE = new URL('../src/data/image-manifest.json', import.meta.url)
const IMAGE_EXTENSION = '.jpg'
const JSON_INDENT = 2

function listImages(folder) {
  return readdirSync(new URL(`${folder}/`, IMAGE_DIR))
    .filter((file) => file.endsWith(IMAGE_EXTENSION))
    .sort()
}

const folders = readdirSync(IMAGE_DIR, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort()

const manifest = Object.fromEntries(folders.map((folder) => [folder, listImages(folder)]))

writeFileSync(OUTPUT_FILE, `${JSON.stringify(manifest, null, JSON_INDENT)}\n`)
