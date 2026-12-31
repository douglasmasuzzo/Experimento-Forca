import { createRoot } from 'react-dom/client'
import { localWords } from './infrastructure/localWords'
import { App } from './ui/App'

createRoot(document.getElementById('root')!).render(<App words={localWords} />)
