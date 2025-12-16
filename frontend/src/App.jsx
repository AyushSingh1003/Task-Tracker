import { useState, useEffect } from "react"
import axios from "axios"

const API = "http://localhost:8080"

export default function App() {
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState("")

  const load = async () => {
    const res = await axios.get(`${API}/tasks`)
    setTasks(res.data)
  }

  useEffect(() => {
    load()
  }, [])

  const addTask = async () => {
    if (!title.trim()) return
    await axios.post(`${API}/tasks`, { title })
    setTitle("")
    load()
  }

  const completeTask = async (id) => {
    await axios.put(`${API}/tasks/${id}/complete`)
    load()
  }

  const deleteTask = async (id) => {
    await axios.delete(`${API}/tasks/${id}`)
    load()
  }

  const completedCount = tasks.filter((t) => t.completed).length
  const progress = tasks.length === 0 ? 0 : Math.round((completedCount / tasks.length) * 100)

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div className="max-w-2xl mx-auto p-6">
        <div className="mb-4">
          <h1 className="text-3xl font-bold">✨ Vibe Task Board</h1>
          <p className="text-gray-600">Track your tasks with auto mood detection</p>
        </div>

        <div className="flex gap-2 mb-6">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border border-gray-300 p-3 rounded-xl flex-1 shadow-sm"
            placeholder="Add a task... (try: urgent bug, design idea, important work)"
          />
          <button onClick={addTask} className="bg-blue-600 hover:bg-blue-700 text-white px-5 rounded-xl shadow-sm">
            Add
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow p-4 mb-6 border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="font-medium">Progress</span>
            <span className="font-semibold">{progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div className="bg-green-500 h-3 rounded-full" style={{ width: `${progress}%` }}></div>
          </div>
          <p className="text-sm text-gray-500 mt-2">
            {completedCount} of {tasks.length} tasks completed
          </p>
        </div>

        <div className="mt-2 space-y-4">
          {tasks.map((t) => (
            <div
              key={t.id}
              className="flex justify-between items-center bg-white p-4 rounded-2xl shadow border border-gray-100"
            >
              <div className="flex gap-4 items-center">
                <input
                  type="checkbox"
                  checked={t.completed}
                  onChange={() => completeTask(t.id)}
                  className="w-5 h-5"
                />
                <span className={t.completed ? "line-through text-gray-400" : "text-lg"}>{t.title}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-xs bg-gray-100 px-3 py-1 rounded-full">{t.mood}</span>
                <button onClick={() => deleteTask(t.id)} className="text-red-500">x</button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow p-5 mt-6 border border-gray-100">
          <h2 className="font-semibold mb-3">Mood Legend</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-600">
            <div>⚡ Urgent <span className="text-gray-400">urgent, asap, now</span></div>
            <div>💡 Creative <span className="text-gray-400">creative, idea, design</span></div>
            <div>🔥 High Focus <span className="text-gray-400">focus, important, work</span></div>
            <div>🌱 Calm <span className="text-gray-400">default mood</span></div>
          </div>
        </div>
      </div>
    </div>
  )
}
