export const getToken = () => localStorage.getItem('token')

export const setAuth = (token, userName) => {
  localStorage.setItem('token', token)
  localStorage.setItem('userName', userName)
}

export const clearAuth = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('userName')
}

export const getUserName = () => localStorage.getItem('userName') || ''
