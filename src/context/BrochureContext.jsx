import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import BrochureModal from '../components/BrochureModal'

const BrochureContext = createContext({ openBrochure: () => {} })

/** Provides `openBrochure()` so any button can open the gated download. */
export function BrochureProvider({ children }) {
  const [open, setOpen] = useState(false)
  const openBrochure = useCallback(() => setOpen(true), [])
  const value = useMemo(() => ({ openBrochure }), [openBrochure])
  return (
    <BrochureContext.Provider value={value}>
      {children}
      <BrochureModal open={open} onClose={() => setOpen(false)} />
    </BrochureContext.Provider>
  )
}

export const useBrochure = () => useContext(BrochureContext)
