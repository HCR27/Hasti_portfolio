import { useEffect } from 'react'

const BASE = 'Hasti Dhameliya — Visual & UI Designer'

export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} — Hasti Dhameliya` : BASE
  }, [title])
}
