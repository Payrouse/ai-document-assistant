import express from 'express'
import cors from 'cors'
import documentRoutes from './routes/document.routes'
import chatRoutes from './routes/chat.routes'

const app = express()

app.use(
  cors({
    origin: 'http://localhost:5173',
  }),
)

app.use(express.json({ limit: '1mb' }))

app.get('/api/health', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'AI Document Assistant API is running',
  })
})

app.use('/api/documents', documentRoutes)
app.use('/api/chat', chatRoutes)

export default app