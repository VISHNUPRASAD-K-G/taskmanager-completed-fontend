import { faArrowRightToBracket, faBars, faClose, faEllipsisVertical, faPowerOff } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Userheader() {
    const navigate = useNavigate()
    const [moreOptions, setmoreOptions] = useState(false)
    const [token, settoken] = useState("")
    const [userMail, setuserMail] = useState("")
    const [dashboardStatus, setdashboardStatus] = useState(true)
    const [taskStatus, settaskStatus] = useState("")
    const [modalOpen, setmodalOpen] = useState(false)

    const handleLogout = () => {
        sessionStorage.removeItem('token')
        sessionStorage.removeItem('existingUser')
        navigate('/')
    }

    useState(() => {
        if (sessionStorage.getItem('token')) {
            settoken(sessionStorage.getItem('token'))
            const userData = JSON.parse(sessionStorage.getItem('existingUser'))
            setuserMail(userData.email)
        }
        if (location.pathname == '/user-dashboard') {
            setdashboardStatus(true)
            settaskStatus(false)
        }
        else if (location.pathname == '/user-tasks') {
            setdashboardStatus(false)
            settaskStatus(true)
        }
    }, [location.pathname])

    return (
        <header className="bg-white shadow-md sticky top-0 z-50">
            <nav className="max-w-7xl mx-auto px-4 py-3 md:flex items-center justify-between hidden">

                {/* Left: Brand */}
                <Link to={'/user-dashboard'} className="flex items-center gap-2">
                    <img src="app-logo.png" alt="no-image" className='w-20' />
                    <span className="font-semibold text-lg">teamSpirit</span>
                </Link>

                {/* Center: Nav Links */}
                <ul className="hidden md:flex gap-6 text-sm font-medium">
                    <Link to={'/user-dashboard'}><li><p className={`${!dashboardStatus && 'hover:text-amber-400'} ${dashboardStatus && 'text-amber-600'}`}>My Dashboard</p></li></Link>

                    <Link to={'/user-tasks'}><li><p className={`${!taskStatus && 'hover:text-amber-400'} ${taskStatus && 'text-amber-600'}`}>My Tasks</p></li></Link>
                </ul>

                {/* Right: Buttons */}
                <div className="flex items-center gap-3">
                    <p>{userMail}</p>
                    {/* log-in/log-out */}
                    <div><button className=' cursor-pointer font-bold' type='button' onClick={() => setmoreOptions(!moreOptions)}><FontAwesomeIcon icon={faEllipsisVertical} /></button></div>
                    {moreOptions &&
                        <div className="absolute right-5 z-10 mt-36 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black/5 focus:outline-hidden" role="menu" aria-orientation="vertical" aria-labelledby="menu-button" tabindex="-1">
                            <div className="py-1" role="none">
                                {token ?
                                    <button type='button' onClick={handleLogout} className=" cursor-pointer block px-4 py-2 text-sm text-gray-700" role="menuitem" tabindex="-1" id="menu-item-1"><FontAwesomeIcon icon={faPowerOff} className='me-2' />Logout</button>
                                    :
                                    <Link to={'/'}><button type='button' className=" cursor-pointer block px-4 py-2 text-sm text-gray-700" role="menuitem" tabindex="-1" id="menu-item-2">Login</button></Link>}
                            </div>
                        </div>
                    }
                </div>
            </nav>
            <nav className='md:hidden px-5'>
                <div className='grid grid-cols-3 justify-between'>
                    <div className='flex items-center'>
                        {!modalOpen ?
                            <button type='button' onClick={() => setmodalOpen(true)} className='text-2xl'><FontAwesomeIcon icon={faBars} /></button>
                            :
                            <button type='button' onClick={() => setmodalOpen(false)} className='text-2xl'><FontAwesomeIcon icon={faClose} /></button>}
                    </div>
                    <div className='flex justify-start m-0 p-0'>
                        <img src="app-logo.png" alt="teamSpirit-Image" className='w-24 m-0 p-0' />
                    </div>
                    <div></div>
                </div>
                {modalOpen &&
                    <div>
                        <div className="py-1">
                            <Link to={'/user-dashboard'}><button type='button' className={`block px-4 py-2 text-sm focus:bg-white/5 focus:outline-hidden ${dashboardStatus ? 'text-amber-600' : 'text-gray-700'}`}>My Dashboard</button></Link>
                            <Link to={'/user-tasks'}><button type='button' className={`block px-4 py-2 text-sm focus:bg-white/5 focus:outline-hidden ${taskStatus ? 'text-amber-600' : 'text-gray-700'}`}>My Tasks</button></Link>
                        </div>
                        <hr />
                        {token ?
                            <div className="py-1 flex justify-between">
                                <button className="px-4 py-2 text-sm text-gray-500 focus:bg-white/5 focus:text-white focus:outline-hidden">{userMail}</button>
                                <button type='button' onClick={handleLogout} className='text-gray-600 text-sm cursor-pointer'><FontAwesomeIcon icon={faPowerOff} className='me-2' />LogOut</button>
                            </div>
                            :
                            <div className='py-1'>
                                <Link to={'/'}><button type='button' onClick={handleLogout} className='text-gray-600 text-sm cursor-pointer'><FontAwesomeIcon icon={faArrowRightToBracket} className='me-2' />Login</button></Link>
                            </div>
                        }
                    </div>
                }
            </nav>
        </header>
    )
}

export default Userheader