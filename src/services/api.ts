import type { ContactPayload } from '../types/portfolio';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

export interface AssistantApiResponse {
  answer: string;
  sources: { title: string; type: string; route?: string }[];
  suggested_follow_ups: string[];
  mode: 'llm' | 'retrieval-fallback';
}

export interface ContactApiResponse {
  status: 'sent' | 'queued' | 'not_configured';
  message: string;
  reference_id?: string;
}

export async function askGauravAssistant(
  question: string,
  history: { role: 'user' | 'assistant'; content: string }[],
  signal?: AbortSignal
): Promise<AssistantApiResponse> {
  const response = await fetch(`${API_BASE_URL}/api/assistant/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question, history: history.slice(-6) }),
    signal,
  });

  if (!response.ok) {
    let detail = 'Unable to reach the AI assistant right now.';
    try {
      const errData = await response.json();
      if (typeof errData?.detail === 'string') {
        detail = errData.detail;
      }
    } catch {
      // keep default message
    }
    throw new Error(detail);
  }

  return response.json();
}

export async function submitContactForm(
  payload: ContactPayload,
  signal?: AbortSignal
): Promise<ContactApiResponse> {
  const response = await fetch(`${API_BASE_URL}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const detail =
      typeof data?.detail === 'string'
        ? data.detail
        : 'Message could not be sent. Please check your details and try again.';
    throw new Error(detail);
  }

  return data as ContactApiResponse;
}

export async function checkResumeAvailability(resumeUrl: string): Promise<boolean> {
  try {
    const res = await fetch(resumeUrl, { method: 'HEAD' });
    const contentType = res.headers.get('content-type') || '';
    return res.ok && contentType.includes('pdf');
  } catch {
    return false;
  }
}
