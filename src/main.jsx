import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/outfit'
import './index.css'
import App from './App.jsx'
import { PrerenderContext } from './seo/context'

const root = document.getElementById('root')
const dataEl = document.getElementById('__PRERENDER_DATA__')
const data = dataEl ? JSON.parse(dataEl.textContent) : null

const app = (
  <StrictMode>
    <PrerenderContext.Provider value={{ head: null, data }}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </PrerenderContext.Provider>
  </StrictMode>
)

// Public pages arrive as finished HTML; account/admin pages arrive empty.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
