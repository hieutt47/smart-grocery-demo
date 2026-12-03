import {getApiBaseUrl, isNativeApp} from './native';

const NATIVE_SESSION_KEY = 'bua_nha_native_session';

export class ApiError extends Error {
  code: string;
  constructor(message: string, code: string) { super(message); this.code = code; }
}

function buildHeaders(hasBody: boolean): Record<string, string> {
  const headers: Record<string, string> = hasBody ? {'Content-Type': 'application/json'} : {};
  if (isNativeApp()) {
    try {
      const token = localStorage.getItem(NATIVE_SESSION_KEY);
      if (token) headers['X-Session-Token'] = token;
    } catch {
      // ignore storage errors
    }
  }
  return headers;
}

export async function api<T>(path: string, method = 'GET', body?: unknown, signal?: AbortSignal): Promise<T> {
  const native = isNativeApp();
  let response: Response;
  try {
    response = await fetch(`${getApiBaseUrl()}/api/v1${path}`, {
      method,
      credentials: native ? 'include' : 'same-origin',
      headers: buildHeaders(body !== undefined),
      body: body === undefined ? undefined : JSON.stringify(body),
      signal
    });
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') throw error;
    throw new ApiError('Chưa kết nối được dịch vụ. Kiểm tra mạng rồi thử lại nhé.', 'NETWORK_ERROR');
  }
  const data = await response.json().catch(() => ({message: 'Dịch vụ đang khởi động. Vui lòng thử lại.', code: 'SERVER_ERROR'}));
  if (!response.ok) {
    if (data.code === 'SESSION_EXPIRED') window.dispatchEvent(new Event('session-expired'));
    throw new ApiError(data.message || 'Có lỗi xảy ra. Vui lòng thử lại.', data.code || 'SERVER_ERROR');
  }
  if (native) {
    try {
      if (path === '/sessions' && typeof data?.session_token === 'string') {
        localStorage.setItem(NATIVE_SESSION_KEY, data.session_token);
      } else if (path === '/session-data' && method === 'DELETE') {
        localStorage.removeItem(NATIVE_SESSION_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }
  return data;
}

export const money = (value: number) => new Intl.NumberFormat('vi-VN').format(value) + ' đ';
export const dateTime = (value: string) => new Intl.DateTimeFormat('vi-VN', {dateStyle: 'short', timeStyle: 'short', timeZone: 'Asia/Ho_Chi_Minh'}).format(new Date(value));

export function trackEvent(
  eventName: 'assistant_ask' | 'random_pick' | 'group_pick' | 'share_click' | 'save_recipe' | 'copy_checklist',
  targetId?: string
): void {
  void fetch(`${getApiBaseUrl()}/api/v1/events`, {
    method: 'POST',
    credentials: isNativeApp() ? 'include' : 'same-origin',
    headers: buildHeaders(true),
    body: JSON.stringify({event_name: eventName, target_id: targetId || null})
  }).catch(() => {});
}
