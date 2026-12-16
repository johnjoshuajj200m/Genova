import { BrowserRouter } from 'react-router-dom'
import { AppRouter } from '@/app/router'
import { PreviewSessionProvider } from '@/features/auth/PreviewSessionProvider'

function App() {
  return (
    <BrowserRouter>
      <PreviewSessionProvider>
        <AppRouter />
      </PreviewSessionProvider>
    </BrowserRouter>
  )
}

export default App
