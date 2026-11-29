import { Download } from 'lucide-react'
import Button from './Button'
import { useBrochure } from '../context/BrochureContext'

/** Opens the gated brochure download. Accepts any Button props. */
export default function BrochureButton({ children = 'Download Brochure', variant = 'outline', ...props }) {
  const { openBrochure } = useBrochure()
  return (
    <Button variant={variant} iconLeft={Download} onClick={openBrochure} aria-haspopup="dialog" {...props}>
      {children}
    </Button>
  )
}
