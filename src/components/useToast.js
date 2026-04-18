import { useState, useCallback } from 'react'

export function useToast() {
  const [toast, setToast] = useState(null)

  const showToast = useCallback((message, emoji = '✅') => {
    setToast({ message, emoji })
    setTimeout(() => setToast(null), 2500)
  }, [])

  const ToastEl = toast ? (
    <div className="toast">
      <span>{toast.emoji}</span>
      {toast.message}
    </div>
  ) : null

  return { showToast, ToastEl }
}
