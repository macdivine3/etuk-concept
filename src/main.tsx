import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionGlobalConfig } from 'framer-motion'
import App from './App'
import './index.css'

if (location.search.includes('still')) MotionGlobalConfig.skipAnimations = true

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
