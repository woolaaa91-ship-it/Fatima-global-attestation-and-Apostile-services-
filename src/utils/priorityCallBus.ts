export interface PriorityCallOpenPayload {
  defaultDocument?: string;
  defaultNote?: string;
}

type PriorityCallListener = (payload: PriorityCallOpenPayload) => void;

const listeners = new Set<PriorityCallListener>();

export function openGlobalPriorityCallModal(
  payload: PriorityCallOpenPayload = {}
): void {
  listeners.forEach((listener) => {
    try {
      listener(payload);
    } catch {
      // Ignore individual subscriber errors
    }
  });
}

export function subscribeGlobalPriorityCallModal(
  listener: PriorityCallListener
): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
