import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts'

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'local-neural-tts',
      configureServer(server) {
        server.middlewares.use('/api/tts', async (req, res, next) => {
          if (req.method !== 'POST') return next()
          let raw = ''
          req.on('data', (chunk) => {
            raw += chunk
          })
          req.on('end', async () => {
            try {
              const body = JSON.parse(raw || '{}')
              const text = String(body.text || '').trim().slice(0, 2000)
              const voiceName = String(body.voiceName || 'en-GB-SoniaNeural')
              if (!text) {
                res.statusCode = 400
                res.end('Missing text')
                return
              }
              const tts = new MsEdgeTTS()
              await tts.setMetadata(
                voiceName,
                OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3
              )
              const { audioStream } = tts.toStream(text)
              const chunks: Buffer[] = []
              for await (const chunk of audioStream) {
                chunks.push(Buffer.from(chunk))
              }
              res.setHeader('Content-Type', 'audio/mpeg')
              res.end(Buffer.concat(chunks))
            } catch {
              res.statusCode = 500
              res.end('TTS error')
            }
          })
        })
      },
    },
  ],
  server: {
    port: 5173,
    open: false,
  },
})
