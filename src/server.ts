import 'reflect-metadata'
import expressApp from './expressApp.ts'

const PORT = process.env.PORT || 8000;

export const startServer = async (server: any) => {
  server.listen(PORT, () => {
    console.log(`Server is listening on ${PORT}`)
  })
}

startServer(expressApp)
  .then(() => {
    console.log("Server is up")
  })
  .catch((error) => {
    console.log("Error while starting server", error)
  })