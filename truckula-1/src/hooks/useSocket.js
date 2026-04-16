import { useEffect, useState } from 'react'
import { io } from 'socket.io-client'

let socketInstance = null

export default function useSocket() {
  const [socket, setSocket] = useState(null)
  const [connected, setConnected] = useState(false)

  useEffect(() => {
    const url = import.meta.env.VITE_SOCKET_URL || 'http://localhost:3001'

    socketInstance = io(url, {
      transports: ['websocket'],
      reconnection: true,
      reconnectionDelay: 1000,
    })

    socketInstance.on('connect', () => {
      console.log('Socket conectado:', socketInstance.id)
      setConnected(true)
    })

    socketInstance.on('disconnect', () => {
      setConnected(false)
    })

    setSocket(socketInstance)

    return () => {
      socketInstance?.disconnect()
    }
  }, [])

  return { socket, connected }
}
