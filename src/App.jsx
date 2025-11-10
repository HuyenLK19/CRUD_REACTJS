import { Route, Routes } from 'react-router-dom'
import './App.css'
import List from './pages/List'
import NotFoundPage from './pages/NotFoundPage'
import Create from './pages/Create'
import Update from './pages/Update'

function App() {

  return (
    <>
    <Routes>
      <Route path='/' element={<List />} />
      <Route path='/create' element={<Create />} />
      <Route path='/update/:id' element={<Update />} />
      <Route path='*' element={<NotFoundPage />} />
    </Routes>
    </>
  )
}

export default App
