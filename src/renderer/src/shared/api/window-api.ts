export const windowApi = {
  minimize: (): Promise<void> => window.koda.window.minimize(),
  toggleMaximize: (): Promise<boolean> => window.koda.window.toggleMaximize(),
  close: (): Promise<void> => window.koda.window.close(),
  isMaximized: (): Promise<boolean> => window.koda.window.isMaximized(),
  onMaximizedChange: (callback: (isMaximized: boolean) => void): (() => void) =>
    window.koda.window.onMaximizedChange(callback)
}
