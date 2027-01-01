import { trackEvent } from '../analytics';
import { apiUrl } from './api';

export type NotifyTopic = 'mac_launch' | 'full_version' | 'release_alerts';

export interface NotifySubmitResult {
  ok: boolean;
  alreadySubscribed?: boolean;
  message: string;
}

const REQUEST_TIMEOUT_MS = 12000;

async function postNotify(
  email: string,
  topic: NotifyTopic,
  source: string
): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    return await fetch(apiUrl('/api/notify'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: email.trim(),
        topic,
        source,
      }),
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function submitNotifySubscription(
  email: string,
  topic: NotifyTopic,
  source: string
): Promise<NotifySubmitResult> {
  let lastError: unknown = null;

  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const response = await postNotify(email, topic, source);
      const data = await response.json().catch(() => ({}));

      if (response.ok && data.success) {
        trackEvent('notify_submit', {
          topic,
          status: data.alreadySubscribed ? 'already_subscribed' : 'success',
          page_path: source,
        });
        return {
          ok: true,
          alreadySubscribed: Boolean(data.alreadySubscribed),
          message:
            data.message ||
            'You are on the list! We will notify you as soon as there is an update.',
        };
      }

      trackEvent('notify_submit', { topic, status: 'error', page_path: source });
      return {
        ok: false,
        message: data.message || 'Could not save your email. Please try again.',
      };
    } catch (err) {
      lastError = err;
      // Retry once on transient network errors (not user aborts)
      if (attempt === 0) {
        await new Promise((resolve) => setTimeout(resolve, 400));
      }
    }
  }

  console.error('[Notify] Request failed:', lastError);

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return {
      ok: false,
      message: 'You appear to be offline. Please check your internet connection and try again.',
    };
  }

  return {
    ok: false,
    message: 'Unable to reach the notification service right now. Please try again in a moment.',
  };
}
