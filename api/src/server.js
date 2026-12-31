import app from './app.js'
if (!['mock','chapa_test'].includes(process.env.PAYMENT_MODE || 'mock')) {
  throw new Error('Only mock and chapa_test modes are allowed.')
}
const port = Number(process.env.PORT || 3000)
app.listen(port, '127.0.0.1', () => console.log('API ready at http://127.0.0.1:' + port))
