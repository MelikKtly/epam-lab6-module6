import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { useTaskBoard } from './hooks/useTaskBoard'
import { Board } from './components/Board'

function App() {
  const board = useTaskBoard()
  return (
    <main>
      <h1>Task Board</h1>
      <Board board={board} />
    </main>
  )
}

const root = document.getElementById('root')
if (!root) throw new Error('No #root element found')

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
