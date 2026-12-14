import { useEffect, useRef, useState } from 'react';

interface NetworkInformationLike extends EventTarget {
  effectiveType?: string;
  saveData?: boolean;
  downlink?: number;
  rtt?: number;
}

export interface NetworkStatus {
  isOnline: boolean;
  wasOffline: boolean;
  justReconnected: boolean;
  isSlowConnection: boolean;
  saveData: boolean;
}

function getConnection(): NetworkInformationLike | null {
  if (typeof navigator === 'undefined') return null;
  const nav = navigator as Navigator & {
    connection?: NetworkInformationLike;
    mozConnection?: NetworkInformationLike;
    webkitConnection?: NetworkInformationLike;
  };
  return nav.connection ?? nav.mozConnection ?? nav.webkitConnection ?? null;
}

export function isConstrainedConnection(conn: NetworkInformationLike | null): {
  isSlow: boolean;
  saveData: boolean;
} {
  if (!conn) return { isSlow: false, saveData: false };
  const effectiveType = conn.effectiveType ?? '';
  const saveData = Boolean(conn.saveData);
  const lowEffectiveType = effectiveType === 'slow-2g' || effectiveType === '2g';
  const highRtt = typeof conn.rtt === 'number' && conn.rtt >= 800;
  const veryLowDownlink =
    typeof conn.downlink === 'number' && conn.downlink > 0 && conn.downlink < 0.5;

  return {
    isSlow: lowEffectiveType || highRtt || veryLowDownlink,
    saveData,
  };
}

export function useNetworkStatus(): NetworkStatus {
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine !== false : true,
  );
  const [wasOffline, setWasOffline] = useState<boolean>(false);
  const [justReconnected, setJustReconnected] = useState<boolean>(false);
  const [constrained, setConstrained] = useState<{ isSlow: boolean; saveData: boolean }>(() =>
    isConstrainedConnection(getConnection()),
  );
  const reconnectTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleOffline = () => {
      if (reconnectTimerRef.current !== null) {
        window.clearTimeout(reconnectTimerRef.current);
        reconnectTimerRef.current = null;
      }
      setIsOnline(false);
      setWasOffline(true);
      setJustReconnected(false);
    };

    const handleOnline = () => {
      setIsOnline(true);
      setJustReconnected(true);
      if (reconnectTimerRef.current !== null) {
        window.clearTimeout(reconnectTimerRef.current);
      }
      reconnectTimerRef.current = window.setTimeout(() => {
        setJustReconnected(false);
        reconnectTimerRef.current = null;
      }, 4500);
    };

    window.addEventListener('offline', handleOffline);
    window.addEventListener('online', handleOnline);

    const conn = getConnection();
    const handleConnectionChange = () => {
      setConstrained(isConstrainedConnection(getConnection()));
    };
    conn?.addEventListener?.('change', handleConnectionChange);

    return () => {
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('online', handleOnline);
      conn?.removeEventListener?.('change', handleConnectionChange);
      if (reconnectTimerRef.current !== null) {
        window.clearTimeout(reconnectTimerRef.current);
      }
    };
  }, []);

  return {
    isOnline,
    wasOffline,
    justReconnected,
    isSlowConnection: constrained.isSlow,
    saveData: constrained.saveData,
  };
}
