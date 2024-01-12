'use server'

import { cookies } from 'next/headers'

const cookieStore = cookies()

export const { delete: remove, get, set, getAll, has } = cookieStore
