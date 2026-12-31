import { useI18n } from '../../shared/index.js'

const title = {en:'Payment review', am:'የክፍያ ግምገማ'}
function Preview() {
  const {t} = useI18n()
  return <main><h1>{t(title)}</h1><p>{t({en:'Preview only. This feature is awaiting implementation.',am:'ይህ ክፍል በልማት ላይ ነው።'})}</p></main>
}
// Public placeholder only. Set roles and enforce server permissions when adding real data.
export const routes = [{path:'/paymentAdmin', title, roles:[], element:<Preview/>}]
