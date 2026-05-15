export type Role = 'admin' | 'manager' | 'user'

export type AuthUser = {
  id: string
  name: string
  email: string
  role: Role
}

export type LoginCredentials = {
  email: string
  password: string
}

export type LoginResponse = {
  user: AuthUser
  accessToken: string
}
