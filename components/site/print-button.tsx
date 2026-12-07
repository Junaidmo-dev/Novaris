'use client'

import { Printer } from 'lucide-react'

export function PrintButton() {
  return <button type="button" className="button button-blue print-control" onClick={() => window.print()}><Printer aria-hidden="true"/> Print capability overview</button>
}
