import { Link, Routes, Route } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useI18n, useSession, Button, Status, api } from './shared/index.js'

const features = import.meta.glob('./features/*/index.jsx', {eager:true})
const routes = Object.values(features).flatMap(feature => feature.routes)

function Home() {
  const {t} = useI18n()
  const [ready,setReady] = useState(null)
  useEffect(() => { api('/health').then(() => setReady(true)).catch(() => setReady(false)) }, [])
  return <main>
    <small>{t({en:'PROJECT STARTER',am:'የፕሮጀክት መነሻ'})}</small>
    <h1>{t({en:'EthioCreator Hub',am:'ኢትዮ ክሬተር ሀብ'})}</h1>
    <Status>{ready === null ? '…' : ready ? t({en:'API connected',am:'ኤፒአይ ተገናኝቷል'}) : t({en:'Check the API server',am:'ሰርቨሩን ያረጋግጡ'})}</Status>
    <nav>{routes.map(r => <Link key={r.path} to={r.path}>{r.title ? t(r.title) : r.path}</Link>)}</nav>
  </main>
}

export default function App() {
  const {language,setLanguage,t} = useI18n()
  const {user} = useSession()
  return <><header><Link to="/">EthioCreator</Link>
    <Button onClick={() => setLanguage(language === 'en' ? 'am' : 'en')}>{language === 'en' ? 'አማርኛ' : 'English'}</Button>
  </header><Routes>
    <Route path="/" element={<Home/>}/>
    {routes.map(r => <Route key={r.path} path={r.path} element={
      !r.roles?.length || r.roles.includes(user?.role) ? r.element : <main>{t({en:'Access restricted',am:'መግባት አይፈቀድም'})}</main>
    }/>)}
    <Route path="*" element={<main>404</main>}/>
  </Routes></>
}
