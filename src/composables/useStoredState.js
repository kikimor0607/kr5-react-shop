import { ref, watch } from 'vue';

export function useStoredState(key, initialValue, validate) {
  function restore() {
    try {
      const stored = JSON.parse(localStorage.getItem(key));
      return validate(stored) ? stored : initialValue;
    } catch {
      return initialValue;
    }
  }

  const state = ref(restore());
  const empty = JSON.stringify(initialValue);

  watch(state, value => {
    try {
      const serialized = JSON.stringify(value);
      if (serialized === empty) localStorage.removeItem(key);
      else localStorage.setItem(key, serialized);
    } catch {
      // При недоступном хранилище состояние остаётся в памяти.
    }
  }, { deep: true, flush: 'sync' });

  return state;
}
