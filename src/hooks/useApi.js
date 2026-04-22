// ─────────────────────────────────────────────────────────────────────────────
// src/hooks/useApi.js
// Generic async data fetching hook with loading, error, refetch
// Uses ES6+ async/await + AbortController
// ─────────────────────────────────────────────────────────────────────────────
import { useState, useEffect, useCallback, useRef } from "react";

/**
 * useApi(fetchFn, deps, options)
 * @param {Function} fetchFn   - async function that returns data
 * @param {Array}    deps      - dependency array (like useEffect)
 * @param {Object}   options   - { immediate: bool, fallbackData: any }
 */
export function useApi(fetchFn, deps = [], options = {}) {
  const { immediate = true, fallbackData = null } = options;

  const [state, setState] = useState({
    data:    fallbackData,
    loading: immediate,
    error:   null,
  });

  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => { mountedRef.current = false; };
  }, []);

  const execute = useCallback(async (...args) => {
    if (!mountedRef.current) return;
    setState(s => ({ ...s, loading: true, error: null }));

    try {
      const result = await fetchFn(...args);
      if (mountedRef.current) {
        setState({ data: result?.data ?? result, loading: false, error: null });
      }
      return { success: true, data: result?.data ?? result };
    } catch (err) {
      if (mountedRef.current) {
        console.warn("[useApi] Error:", err.message);
        // Graceful degradation: keep fallbackData if backend unavailable
        setState(s => ({ data: s.data ?? fallbackData, loading: false, error: err.message }));
      }
      return { success: false, error: err.message };
    }
  }, [fetchFn]); // eslint-disable-line

  useEffect(() => {
    if (immediate) execute();
  }, deps); // eslint-disable-line

  return { ...state, refetch: execute, execute };
}

/**
 * useMutation(mutateFn)
 * For POST/PUT/DELETE operations
 */
export function useMutation(mutateFn) {
  const [state, setState] = useState({ loading: false, error: null, data: null });

  const mutate = useCallback(async (...args) => {
    setState({ loading: true, error: null, data: null });
    try {
      const result = await mutateFn(...args);
      setState({ loading: false, error: null, data: result?.data ?? result });
      return { success: true, data: result?.data ?? result };
    } catch (err) {
      setState({ loading: false, error: err.message, data: null });
      return { success: false, error: err.message };
    }
  }, [mutateFn]); // eslint-disable-line

  return { ...state, mutate };
}

/**
 * useLivePolling(fetchFn, interval)
 * Polls endpoint every N ms — for live scores
 */
export function useLivePolling(fetchFn, interval = 5000, enabled = true) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => { mountedRef.current = false; };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const poll = async () => {
      try {
        const result = await fetchFn();
        if (mountedRef.current) setData(result?.data ?? result);
      } catch (err) {
        if (mountedRef.current) setError(err.message);
      }
    };

    poll(); // immediate first call
    const id = setInterval(poll, interval);
    return () => clearInterval(id);
  }, [enabled, interval]); // eslint-disable-line

  return { data, error };
}
