import { createJSONStorage } from 'zustand/middleware'

export function createSafeStorage<T>(getStorage: () => Storage) {
  return createJSONStorage<T>(() => {
    const storage = getStorage()

    return {
      getItem: (name) => storage.getItem(name),
      setItem: (name, value) => {
        try {
          storage.setItem(name, value)
        } catch (error) {
          console.warn(`Failed to save ${name}`, error)
        }
      },
      removeItem: (name) => storage.removeItem(name),
    }
  })
}
