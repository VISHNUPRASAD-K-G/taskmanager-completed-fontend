

// =================================================================================================================
//   ----------------------------------------  common  ----------------------------------------

import { commonApi } from "./commonApi"
import { serverUrl } from "./serverUrl"

export const loginApi = async(reqBody) =>{
    return commonApi('POST', `${serverUrl}/login`, reqBody)
}

export const genearateDescriptionApi = async(reqBody) =>{
    return commonApi('POST', `${serverUrl}/ai-description`, reqBody)
}

// =================================================================================================================
//  -----------------------------------------------  Admin  -----------------------------------------------

export const registerApi = async(reqBody)=>{
    return commonApi('POST', `${serverUrl}/register`, reqBody)
}

export const allUsersApi = async(searchKey) =>{
    return commonApi('GET', `${serverUrl}/all-users-registered?search=${searchKey}`)
}

export const deleteUsersApi = async(id)=>{
    return await commonApi('DELETE', `${serverUrl}/delete-user/${id}`)
}

export const allUserTasksAdminApi = async(searchKey) =>{
    return commonApi('GET', `${serverUrl}/all-user-tasks-admin?search=${searchKey}`)
}

export const allUserTasksVisibilityUpdateApi = async(id, reqBody) =>{
    return commonApi('PUT', `${serverUrl}/user-tasks-visibility-update/${id}`, reqBody)
}

export const deleteTaskApi = async(id)=>{
    return await commonApi('DELETE', `${serverUrl}/delete-task/${id}`)
}

export const editTaskApi = async(id, reqBody) =>{
    return commonApi('PUT', `${serverUrl}/user-tasks-edit-admin/${id}`, reqBody)
}

export const taskByStatusApi = async() =>{
    return commonApi('GET', `${serverUrl}/tasks-by-status`)
}

export const taskByPriorityApi = async() =>{
    return commonApi('GET', `${serverUrl}/tasks-by-priority`)
}

// =================================================================================================================
//  -----------------------------------------------  Users  -----------------------------------------------

export const addTaskApi = async(reqBody)=>{
    return commonApi('POST', `${serverUrl}/add-task-user`, reqBody)
}

export const allUserSpecficTasksApi = async(userMail, searchKey) =>{
    return commonApi('GET', `${serverUrl}/user-specfic-tasks/${userMail}?search=${searchKey}`)
}

export const allUserTasksStatusUpdateApi = async(id, reqBody) =>{
    return commonApi('PUT', `${serverUrl}/user-specfic-tasks-update/${id}`, reqBody)
}
