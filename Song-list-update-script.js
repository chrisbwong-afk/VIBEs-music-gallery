
const fs = require('fs')
const path = require('path')

const audioDir = path.join(__dirname, 'Audio')
const outputFile = path.join(__dirname, 'Song-list.json')

// Cloudflare R2 public URL
const R2_BASE_URL = 'https://pub-a9192d1c9f394f8f8df215f2ca80c390.r2.dev'

const files = fs.readdirSync(audioDir)

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const temp = array[i]
    array[i] = array[j]
    array[j] = temp
  }
  return array
}

const songs = shuffle(
    files
        .filter(file => file.toLowerCase().endsWith('.mp3'))
        .map(file => {
            const base = file
                .replace(/\.mp3$/i, '')
                .replace(/^\d+\s*/, '') // removes "130 "

            return {
                id: base,
                title: base,
                file: `${R2_BASE_URL}/Audio/${encodeURIComponent(file)}`,
                cover: `${R2_BASE_URL}/Thumbnail/${encodeURIComponent(base + '.jpg')}`,
                preload: "none"
            }
        })
)

fs.writeFileSync(outputFile, JSON.stringify(songs, null, 2))

console.log("Song-list.json generated!")
console.log("AUDIO DIR:", audioDir)
console.log("FILES:", files)
console.log("FILTERED:", files.filter(f => f.toLowerCase().endsWith('.mp3')))
