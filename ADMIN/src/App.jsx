import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './Pages/hotelOwner/Layout'
import Dashboard from './Pages/hotelOwner/Dashboard'
import AddRoom from './Pages/hotelOwner/AddRoom'
import ListRoom from './Pages/hotelOwner/ListRoom'


const App = () => {
  return (
    <>
      <Routes>
        <Route path='/owner' element={<Layout />} >
        <Route index element={<Dashboard />} />
        <Route path='add-room' element={<AddRoom />} />
        <Route path='list-room' element={<ListRoom />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
