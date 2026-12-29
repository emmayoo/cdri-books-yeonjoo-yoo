interface PersistedStore {
  persist: {
    getOptions: () => { name?: string }
    rehydrate: () => Promise<void> | void
  }
}

export function syncStoreAcrossTabs({ persist }: PersistedStore) {
  window.addEventListener('storage', ({ key, newValue }) => {
    if (newValue && key === persist.getOptions().name) void persist.rehydrate()
  })
}
