import { Providers } from "./contexts"

function App() {

  const apiUrl = import.meta.env.VITE_API_URL ?? ""

  if (apiUrl.length === 0) {
    console.warn("VITE_API_URL não está definido!")
    return (
      <div style={{ padding: "2rem", textAlign: "center", color: "red" }}>
        VITE_API_URL não está definido. Verifique suas variáveis de ambiente (.env)!
      </div>
    )
  }

  return <Providers/>
}



export default App
