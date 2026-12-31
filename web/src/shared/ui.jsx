import { createContext, useContext, useState, useEffect } from 'react'
import { api } from './api.js'

const Context = createContext(null)
export const useI18n = () => useContext(Context).i18n
export const useSession = () => useContext(Context).session
export function Providers({children}) {
  const [language, setLanguage] = useState(localStorage.getItem('language') || 'en')
  const [user,setUser] = useState(null)
  async function refresh() {
    try { setUser(await api('/auth/me')) }
    catch (err) { setUser(null); if (err.status !== 401) throw err }
  }
  useEffect(() => {
    document.documentElement.lang = language
    localStorage.setItem('language', language)
  }, [language])
  const t = messages => messages[language] ?? messages.en
  return <Context.Provider value={{i18n:{language,setLanguage,t},session:{user,refresh}}}>
    {children}
  </Context.Provider>
}
export const Button = props => <button type="button" {...props}/>
export const Field = ({label,...props}) => <label>{label}<input {...props}/></label>
export const Status = ({children}) => <span role="status">{children}</span>
