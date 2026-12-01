import React, { useState, useEffect, useRef } from 'react'

interface DesktopDeviceFrameProps {
  children: React.ReactNode
}

export const DesktopDeviceFrame: React.FC<DesktopDeviceFrameProps> = ({ children }) => {
  const iframeRef = useRef<HTMLIFrameElement>(null)

  const isInsideIframe = typeof window !== 'undefined' && window.self !== window.top

  const [isDesktop, setIsDesktop] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    return window.innerWidth >= 768
  })

  const [initialPath] = useState<string>(() => {
    if (typeof window === 'undefined') return '/'
    return window.location.pathname + window.location.search
  })

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 768px)')
    const handleChange = (e: MediaQueryListEvent) => {
      setIsDesktop(e.matches)
    }

    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  useEffect(() => {
    if (isInsideIframe || !isDesktop) return

    const handlePopState = () => {
      try {
        const targetPath = window.location.pathname + window.location.search
        if (iframeRef.current && iframeRef.current.contentWindow) {
          const iframeCurrentPath =
            iframeRef.current.contentWindow.location.pathname +
            iframeRef.current.contentWindow.location.search

          if (iframeCurrentPath !== targetPath) {
            iframeRef.current.contentWindow.location.replace(targetPath)
          }
        }
      } catch (e) {
        // Cross-origin safety
      }
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [isInsideIframe, isDesktop])

  if (isInsideIframe || !isDesktop) {
    return <>{children}</>
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-tr from-[#edf2fc] via-[#f5f8fe] to-[#faf5fc] flex items-center justify-center p-4 sm:p-6 select-none relative overflow-x-hidden font-sans">
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-sky-200/25 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[450px] h-[450px] bg-purple-200/20 rounded-full blur-[130px] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center">
        <div className="relative w-[360px] h-[730px] max-h-[86vh] bg-[#1a1a1d] rounded-[46px] p-[6px] shadow-[0_24px_60px_-10px_rgba(0,0,0,0.22),0_12px_28px_-6px_rgba(0,0,0,0.14),0_0_0_1px_rgba(255,255,255,0.08)] ring-1 ring-black/80 flex flex-col">
          <div className="relative w-full h-full bg-[var(--background)] rounded-[40px] overflow-hidden flex flex-col">
            <iframe
              ref={iframeRef}
              src={initialPath}
              title="Mobile App Preview"
              className="w-full h-full border-0 select-auto bg-[var(--background)] no-scrollbar"
              style={{
                colorScheme: 'light',
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
              }}
            />
          </div>
        </div>

        <div className="w-64 h-6 bg-slate-900/15 blur-lg rounded-full mt-3 pointer-events-none" />
      </div>
    </div>
  )
}

export default DesktopDeviceFrame
