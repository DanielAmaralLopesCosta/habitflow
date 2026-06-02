import { useEffect, useState } from 'react'

let toastTimeout

export default function Toast({ message, onDismiss }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true))
    toastTimeout = setTimeout(() => {
      setVisible(false)
      setTimeout(onDismiss, 300)
    }, 3000)
    return () => clearTimeout(toastTimeout)
  }, [onDismiss])

  return (
    <div
      role="alert"
      className={`fixed bottom-5 right-4 z-50 flex items-center gap-2 px-4 py-3 rounded-xl
                  bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-lg
                  text-sm font-medium text-slate-900 dark:text-white
                  transition-all duration-300 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
    >
      {message}
    </div>
  )
}
