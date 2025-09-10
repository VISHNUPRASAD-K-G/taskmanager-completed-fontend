import React, { useEffect, useState } from 'react'
import Adminheader from '../components/Adminheader'
import { allUsersApi, allUserTasksAdminApi, taskByPriorityApi, taskByStatusApi } from '../../services/allApi'
import { faGear, faUsers } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const COLORS = ["#FF6384", "#36A2EB", "#FFCE56", "#4BC0C0", "#8E44AD"];

function Admindashboard() {
  const [totalUsers, settotalUsers] = useState("")
  const [totalTasks, settotalTasks] = useState("")
  const [taskStatus, settaskStatus] = useState([])
  const [taskPriority, settaskPriority] = useState([])

  const allTasks = async () => {
    const result = await allUserTasksAdminApi("")
    if (result.status == 200) {
      settotalTasks(result.data.length)
    }
  }

  const getAllUsers = async () => {
    const result = await allUsersApi("")
    if (result.status == 200) {
      settotalUsers(result.data.length)
    }
  }

  const getTasksStatus = async () => {
    const result = await taskByStatusApi()
    if (result.status == 200) {
      settaskStatus(result.data.map(d => ({ name: d._id, value: d.count })))
    }
  }

  const getTasksPriority = async () => {
    const result = await taskByPriorityApi()
    console.log(result.data);
    
    if (result.status == 200) {
      settaskPriority(result.data.map(d => ({ name: d._id, value: d.count })))
    }
  }
  console.log(taskPriority);
  

  useEffect(() => {
    if (sessionStorage.getItem('token')) {
      allTasks()
      getAllUsers()
      getTasksStatus()
      getTasksPriority()
    }
  }, [])
  return (
    <>
      <Adminheader />
      <div className='md:px-20 px-10'>
        <div className='mt-10 grid md:grid-cols-2 gap-5'>
          <div className='rounded border border-gray-200 shadow py-3 px-5 grid grid-cols-2'>
            <div>
              <h1 className='font-bold text-xl text-center'>Total Tasks</h1>
              <h1 className='font-bold text-2xl text-center'>{totalTasks || 0}</h1>
            </div>
            <div className='flex justify-center items-center'>
              <p className='text-2xl text-blue-500'><FontAwesomeIcon icon={faGear} /></p>
            </div>
          </div>
          <div className='rounded border border-gray-200 shadow py-3 px-5 grid grid-cols-2'>
            <div>
              <h1 className='font-bold text-xl text-center'>Total Users</h1>
              <h1 className='font-bold text-2xl text-center'>{totalUsers || 0}</h1>
            </div>
            <div className='flex justify-center items-center'>
              <p className='text-2xl text-green-500'><FontAwesomeIcon icon={faUsers} /></p>
            </div>
          </div>
        </div>

        <div className='mt-20 mb-10 grid md:grid-cols-2 gap-5'>
          <div>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={taskStatus} dataKey="value" nameKey="name" outerRadius={100} label>
                  {taskStatus.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={taskPriority}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill="#36A2EB" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </>
  )
}

export default Admindashboard