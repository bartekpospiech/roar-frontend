'use client'

import Cookies from 'js-cookie'

export const clientCookieService = {
  get: (key: string) => Cookies.get(key),
  getAll: () => Cookies.get(),
  set: (key: string, value: string) => Cookies.set(key, value),
  remove: (key: string) => Cookies.remove(key),
  has: (key: string) => Boolean(Cookies.get(key)),
}
