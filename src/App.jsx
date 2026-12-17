import { useState } from 'react'
import Button from './components/Button'
import Input from './components/Input'

const App = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [submittedMessage, setSubmittedMessage] = useState('')
  const [clickCount, setClickCount] = useState(0)

  const handleUsernameChange = (event) => {
    setUsername(event.target.value)
  }

  const handlePasswordChange = (event) => {
    setPassword(event.target.value)
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!username.trim()) {
      setSubmittedMessage('Будь ласка, введіть ім’я користувача.')
      return
    }

    const passwordStatus = password ? 'пароль введено' : 'без пароля'
    setSubmittedMessage(`Вітаємо, ${username.trim()}! (${passwordStatus})`)
  }

  const handleReset = () => {
    setUsername('')
    setPassword('')
    setSubmittedMessage('')
  }

  const handleCounterClick = () => {
    setClickCount((prevCount) => prevCount + 1)
  }

  return (
    <main className="app-container">
      <section className="card">
        <h1>React компоненти: Input та Button</h1>
        <p className="subtitle">
          Демонстрація функціональних компонентів із передачею props та обробкою подій.
        </p>

        <form className="demo-form" onSubmit={handleSubmit}>
          <Input
            type="text"
            placeholder="Введіть ім’я користувача"
            value={username}
            onChange={handleUsernameChange}
          />

          <Input
            type="password"
            placeholder="Введіть пароль"
            value={password}
            onChange={handlePasswordChange}
          />

          <div className="button-group">
            <Button type="submit" text="Надіслати" />
            <Button type="button" text="Очистити" onClick={handleReset} />
          </div>
        </form>

        {submittedMessage && (
          <p className="status-message" role="status">
            {submittedMessage}
          </p>
        )}

        <div className="counter-section">
          <Button
            type="button"
            text={`Кліків: ${clickCount}`}
            onClick={handleCounterClick}
          />
        </div>
      </section>
    </main>
  )
}

export default App
