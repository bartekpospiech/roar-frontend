import { atomWithStorage } from 'jotai/utils'

export const languageAtom = atomWithStorage('appLanguage', 'en-GB', undefined, { getOnInit: true })
