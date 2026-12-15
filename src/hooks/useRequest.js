import { useEffect, useState } from 'react';

// load должен быть функцией со стабильной ссылкой.
export default function useRequest(load, id = null, enabled = true) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!enabled) return;
    const controller = new AbortController();
    const options = { signal: controller.signal };

    async function run() {
      try {
        const data = await (id === null ? load(options) : load(id, options));
        if (!controller.signal.aborted) setResult({ id, attempt, data, error: null });
      } catch (error) {
        if (error.name !== 'AbortError' && !controller.signal.aborted) {
          setResult({ id, attempt, data: null, error: error.message || 'Ошибка загрузки.' });
        }
      }
    }

    run();
    return () => controller.abort();
  }, [load, id, attempt, enabled]);

  const current = result?.id === id && result?.attempt === attempt ? result : null;
  return { data: current?.data, error: current?.error, isLoading: enabled && !current, retry: () => setAttempt(value => value + 1) };
}
