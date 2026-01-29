import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { ThemeProvider } from './contexts/ThemeContext'
import { ToastProvider } from './contexts/ToastContext'
import { I18nProvider } from './contexts/I18nContext'
import { ToastList } from './components/ToastList'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <I18nProvider>
      <ThemeProvider>
        <ToastProvider>
          <App />
          <ToastList />
        </ToastProvider>
      </ThemeProvider>
    </I18nProvider>
  </StrictMode>,
)
