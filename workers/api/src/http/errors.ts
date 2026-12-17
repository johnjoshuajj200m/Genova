import { json } from './json'

export type ErrorCategory = 'd1' | 'type' | 'range' | 'syntax' | 'error' | 'unknown'

/**
 * Generic client response for unexpected failures. The body never includes the
 * exception message, stack, SQL text or request data.
 */
export function internalServerError(): Response {
  return json({ error: 'internal_server_error' }, { status: 500 })
}

/** Classify an exception without copying its message into logs. */
export function categorizeError(error: unknown): ErrorCategory {
  if (!(error instanceof Error)) return 'unknown'
  if (error.name === 'D1Error' || error.message.startsWith('D1_ERROR')) return 'd1'
  if (error instanceof TypeError) return 'type'
  if (error instanceof RangeError) return 'range'
  if (error instanceof SyntaxError) return 'syntax'
  return 'error'
}

function requestId(request: Request): string {
  const ray = request.headers.get('CF-Ray')?.trim()
  if (ray && /^[A-Za-z0-9-]+$/.test(ray)) return ray
  return crypto.randomUUID()
}

/**
 * Server-side diagnostic only. Logs request id, method, route, error category
 * and timestamp. Does not log exception messages, stacks, headers, cookies,
 * query strings or request bodies.
 */
export function logUnexpectedError(request: Request, error: unknown): void {
  console.error('genova-api unexpected error', {
    requestId: requestId(request),
    method: request.method,
    route: new URL(request.url).pathname,
    category: categorizeError(error),
    timestamp: new Date().toISOString(),
  })
}
