import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'


function App() {
  const [task, setTask] = useState('')
  const [list, setList] = useState([])

  const tambahTask = () => {
    if (task === '') return

    setList([...list, task])
    setTask('')
  }

  const hapusTask = (index) => {
    const dataBaru = list.filter((_, i) => i !== index)
    setList(dataBaru)
  }

  return (
    <div>
      <h1>To-Do List</h1>

      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Masukkan tugas"
      />

      <button onClick={tambahTask}>Tambah</button>

      <ul>
        {list.map((item, index) => (
          <li key={index}>
            {item}
            <button onClick={() => hapusTask(index)}>
              Hapus
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App