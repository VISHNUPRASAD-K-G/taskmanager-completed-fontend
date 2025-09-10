import React, { useEffect, useState } from 'react'
// import { allUserTasksStatusUpdateApi, editTaskApi, genearateDescriptionApi } from '../services/allApi';
import { faStar } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { allUserTasksStatusUpdateApi, deleteTaskApi, editTaskApi, genearateDescriptionApi } from '../../services/allApi';

const STATUSES = ["Pending", "In-progress", "Done"]

function Kanbanboard({ tasks = [], onReload }) {
    const [updateStatus, setupdateStatus] = useState({})
    const [editingTasks, seteditingTasks] = useState({})
    const [modalControl, setmodalControl] = useState(false)
    const [isLoading, setisLoading] = useState(false)
    const [tempEdit, settempEdit] = useState({})
    const fmtDate = (iso) =>
        iso ? new Date(iso).toLocaleDateString() : "-";

    const videoDrag = (e, task) => {
        const details = {
            taskDetails: task
        }
        e.dataTransfer.setData("details", JSON.stringify(details))
    }

    const videoOver = (e) => {
        e.preventDefault()
    }

    const videoDrop = async (e, status) => {
        const newStatus = status
        const taskDetails = JSON.parse(e.dataTransfer.getData("details"))['taskDetails']
        const id = taskDetails._id
        tasks = tasks.map((item) => item._id == taskDetails._id ? { ...item, status: newStatus } : item)
        const result = await allUserTasksStatusUpdateApi(id, { status: newStatus })
        onReload?.()

    }

    const editTask = (id) => {
        const editingTask = tasks.find((item) => item._id === id)
        console.log(editingTask);

        seteditingTasks(editingTask)
        settempEdit(editingTask)
        setmodalControl(true)
    }

    const generateDescription = async () => {
        const { title } = tempEdit
        if (title == "") {
            toast.info('Please enter the title')
        }
        else {
            setisLoading(true)
            const result = await genearateDescriptionApi({ title })
            if (result.status == 200) {
                settempEdit({ ...tempEdit, description: result.data.description })
            }
            else {
                toast.warning("can't generate at the moment")
            }
            setisLoading(false)
        }
    }

    const handleEdit = async () => {
        const { title, description, dueDate, status, _id } = tempEdit
        if (!title || !description || !dueDate) {
            toast.info('Complete all the fields')
        }
        else {
            const id = _id
            const result = await editTaskApi(id, { title, description, dueDate, status, _id })
            if (result.status == 200) {
                onReload?.()
                setmodalControl(false)
                seteditingTasks({})
                settempEdit({})
            }
        }
    }

    const deleteTask = async (id) => {
        const result = await deleteTaskApi(id)
        if (result.status == 200) {
            onReload?.()
        }
    }

    return (
        <>
            <div className="grid md:grid-cols-3 gap-4">
                {STATUSES.map((status) => (
                    <section key={status} className={`rounded-xl border border-dashed p-3  dark:border-neutral-800 ${status == "Pending" ? 'bg-blue-100' : status == "In-progress" ? 'bg-amber-100' : "bg-green-100"}`} droppable={true} onDragOver={(e) => videoOver(e)} onDrop={(e) => videoDrop(e, status)}>
                        <div className="flex items-center justify-between mb-3">
                            <h3 className="font-bold text-black text-lg">
                                {status}
                                <span className='font-bold text-black ml-2'>-</span>
                                <span className="ml-2 text-sm text-gray-500">
                                    {tasks.filter(t => t.status === status).length}
                                </span>
                            </h3>
                        </div>

                        <div className="space-y-3">
                            {
                                tasks.filter(t => t.status === status).length > 0 ?
                                    tasks.filter(t => t.status === status).map(task => (
                                        <article key={task._id} className="rounded-lg border bg-white p-3 shadow-sm dark:border-neutral-700 cursor-grab" draggable onDragStart={(e) => videoDrag(e, task)}>
                                            <h4 className="font-semibold text-xl">{task.title}</h4>
                                            <h5 className={`text-md ${task?.priority == 'High' ? 'text-red-400 font-bold' : task?.priority == 'Medium' ? 'text-amber-600 font-medium' : 'text-green-500'} `}>{task?.priority} priority task.</h5>
                                            {task.description && (
                                                <p className="mt-1 text-sm text-gray-600 dark:text-gray-500">{task.description}</p>
                                            )}

                                            <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
                                                <span>Due: {fmtDate(task.dueDate)}</span>
                                                <div className="flex items-center gap-2">
                                                    <button
                                                        onClick={() => editTask(task._id)} type='button'
                                                        className="px-2 py-1 rounded dark:hover:bg-neutral-700 cursor-pointer hover:text-gray-400"
                                                    >
                                                        Edit
                                                    </button>
                                                    <button onClick={() => deleteTask?.(task._id)} type='button'
                                                        className="px-2 py-1 rounded hover:bg-red-100 text-red-600 dark:hover:bg-red-950/30 cursor-pointer"
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </div>
                                        </article>
                                    ))
                                    :
                                    <p className='text-neutral-600/60 text-shadow text-sm'>No tasks in this column - drop one here or add new.</p>
                            }
                        </div>
                    </section>
                ))}
            </div>

            {modalControl &&
                <div className="relative z-50" aria-labelledby="dialog-title" role="dialog" aria-modal="true">

                    <div className="fixed inset-0 bg-gray-500/75 transition-opacity" aria-hidden="true"></div>

                    <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
                        <div className="flex md:min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
                            {/* changed min-h-full -> md:min-h-full */}
                            <div className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg">
                                <div className='bg-white p-4 '>
                                    <h3 className="text-lg font-semibold mb-3" id="dialog-title"> Edit Task</h3>
                                    <hr className='' />
                                    <form className="space-y-4 mt-3">
                                        {/* Title */}
                                        <div>
                                            <label className="block text-sm font-medium mb-1">Title</label>
                                            <input type="text" className="w-full border rounded px-3 py-2 focus:outline-none focus:ring" value={tempEdit.title} onChange={(e) => settempEdit({ ...tempEdit, title: e.target.value })} placeholder="Enter task title" />
                                        </div>

                                        {/* Description */}
                                        <div className=' relative'>
                                            <label className="block text-sm font-medium mb-1">Description</label>
                                            <div className=' relative'>
                                                <textarea className="w-full border rounded px-3 py-2 h-24 resize-y focus:outline-none focus:ring" value={tempEdit.description} onChange={(e) => settempEdit({ ...tempEdit, description: e.target.value })} placeholder="Enter task description" />
                                                {isLoading &&
                                                    <div className=' absolute w-full h-full bg-gray-300 top-0 left-0 border rounded flex items-center justify-center'>
                                                        <div className='w-8 h-8 rounded-full border-2 border-t-white animate-spin'></div>
                                                    </div>
                                                }
                                            </div>
                                            {!isLoading &&
                                                <div className=' absolute py-1 px-2 rounded-md bg-black/60 text-white right-3 bottom-3 text-xs'>
                                                    <button type='button' onClick={generateDescription} className=' cursor-pointer hover:underline'><FontAwesomeIcon icon={faStar} /> Generate with AI</button>
                                                </div>
                                            }
                                        </div>

                                        {/* Status & Due Date */}
                                        <div className="grid md:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium mb-1">Status</label>
                                                <select className="w-full border rounded px-3 py-2 focus:outline-none focus:ring" value={tempEdit.status} onChange={(e) => settempEdit({ ...tempEdit, status: e.target.value })} >
                                                    <option value='Pending'>Pending</option>
                                                    <option value='In-progress'>In-progress</option>
                                                    <option value='Done'>Done</option>
                                                </select>
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium mb-1">Due Date</label>
                                                <input type="date" className="w-full border rounded px-3 py-2 focus:outline-none focus:ring" value={tempEdit.dueDate.split("T")[0]} onChange={(e) => settempEdit({ ...tempEdit, dueDate: e.target.value })} />
                                            </div>
                                        </div>
                                        <hr className='mt-3' />
                                        {/* Actions */}
                                        <div className="mt-3 bg-gray-50 px-6 -mx-6 flex justify-end gap-3">
                                            <button onClick={() => setmodalControl(false)} type="button" className="px-4 py-2 rounded border border-gray-200 hover:bg-gray-300 bg-gray-200 cursor-pointer">Cancel</button>
                                            <button onClick={handleEdit} type="button" className="px-4 py-2 rounded text-white bg-amber-500 border border-amber-500 hover:text-amber-500 hover:bg-white cursor-pointer">Edit Task</button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            }
        </>
    )
}

export default Kanbanboard