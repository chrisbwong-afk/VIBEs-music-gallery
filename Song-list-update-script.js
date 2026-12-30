const fs = require('fs')
const path = require('path')

const inputFile = path.join(__dirname, 'Song-files.json')
const outputFile = path.join(__dirname, 'Song-list.json')

// Cloudflare R2 public URL
const R2_BASE_URL = 'https://pub-a9192d1c9f394f8f8df215f2ca80c390.r2.dev'

// Read audio filename inventory
const audioFiles = JSON.parse(fs.readFileSync(inputFile, 'utf8'))

const songs = audioFiles.map(filename => {
    // Remove extension
    const name = filename.replace(/\.mp3$/i, '')

    // Remove BPM prefix (e.g. "146 Michael Morningstar" -> "Michael Morningstar")
    const title = name.replace(/^\d+\s+/, '')

    // Encode filenames for URLs, preserving folder separators
    const audioURL = `${R2_BASE_URL}/Audio/${encodeURIComponent(filename)}`
    const thumbnailURL = `${R2_BASE_URL}/Thumbnail/${encodeURIComponent(title + '.jpg')}`

    return {
        id: title,
        title: title,
        file: audioURL,
        cover: thumbnailURL,
        preload: 'none'
    }
})

// Shuffle songs
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[array[i], array[j]] = [array[j], array[i]]
    }
    return array
}

shuffle(songs)

// Generate Song-list.json
fs.writeFileSync(outputFile, JSON.stringify(songs, null, 4))

console.log(`Successfully generated Song-list.json with ${songs.length} songs.`)