import React from 'react'
import { Outlet } from 'react-router-dom'
import PagesNavbar from '../../pagesNavbar/PagesNavbar'

const OpenPage = () => {
  return (
     <div className="min-h-screen">
      <PagesNavbar />

      <div>
        <Outlet />
      </div>
    </div>
  )
}

export default OpenPage
