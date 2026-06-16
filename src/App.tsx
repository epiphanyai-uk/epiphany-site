import AppRouter from './routes/AppRouter'
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from '@vercel/speed-insights/react';

export default function App() {
  return (
    <>
      <AppRouter />
      <Analytics />
      <SpeedInsights />
    </>
  )
}