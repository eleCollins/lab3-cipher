import { useState } from "react"
import CryptoJS from "crypto-js"


const SECRET_KEY = "mySecretKey123"

function App() {

  const [inputText, setInputText] = useState("")
  const [cipheredText, setCipheredText] = useState("")
  const [decipheredText, setDecipheredText] = useState("")
  const handleCipher = () => {
    const encrypted = CryptoJS.AES.encrypt(inputText, SECRET_KEY).toString()
    setCipheredText(encrypted)
  }

  const handleDecipher = () => {
    const bytes = CryptoJS.AES.decrypt(cipheredText, SECRET_KEY)
    const decrypted = bytes.toString(CryptoJS.enc.Utf8)
    setDecipheredText(decrypted)
  }

  return (
    <div>
      <h1>Cipher & Decipher</h1>
      <input
        type="text"
        placeholder="Type something..."
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
      />

      <button onClick={handleCipher}>Cifrar</button>
      <p>Texto Cifrado: {cipheredText}</p>
      <button onClick={handleDecipher}>Descifrar</button>
      <p>Texto Descifrado: {decipheredText}</p>
    </div>
  )
}

export default App