import { ref, watch } from 'vue';

export function useRequest(load, getId = () => null, isEnabled = () => true) {
  const data = ref(null);
  const error = ref('');
  const isLoading = ref(false);
  const attempt = ref(0);

  watch([getId, isEnabled, attempt], async ([id, enabled], _, onCleanup) => {
    data.value = null;
    error.value = '';
    isLoading.value = enabled;
    if (!enabled) return;

    const controller = new AbortController();
    const options = { signal: controller.signal };
    onCleanup(() => controller.abort());

    try {
      const result = await (id === null ? load(options) : load(id, options));
      if (!controller.signal.aborted) data.value = result;
    } catch (reason) {
      if (!controller.signal.aborted && reason.name !== 'AbortError') {
        error.value = reason.message || 'Ошибка загрузки.';
      }
    } finally {
      if (!controller.signal.aborted) isLoading.value = false;
    }
  }, { immediate: true });

  return { data, error, isLoading, retry: () => { attempt.value++; } };
}
