import type { JSX } from "react"
import Board from "./components/Board"

function App(): JSX.Element {

  return (
    <>
      <div className="h-screen w-full bg-neutral-900 text-neutral-50">
        <Board />
      </div>
    </>
  )
}

export default App
