/**
 * Lelemon SDK - Core
 *
 * This is the core module. For observing LLM clients, use provider-specific imports:
 *
 * @example OpenAI
 * ```typescript
 * import { init, observe, flush } from '@lelemon-ai/trace/openai';
 * ```
 *
 * @example Anthropic
 * ```typescript
 * import { init, observe, flush } from '@lelemon-ai/trace/anthropic';
 * ```
 *
 * @example AWS Bedrock
 * ```typescript
 * import { init, observe, flush } from '@lelemon-ai/trace/bedrock';
 * ```
 *
 * @example Google Gemini
 * ```typescript
 * import { init, observe, flush } from '@lelemon-ai/trace/gemini';
 * ```
 *
 * @example OpenRouter
 * ```typescript
 * import { init, observe, flush } from '@lelemon-ai/trace/openrouter';
 * ```
 */

// ─────────────────────────────────────────────────────────────
// Core API
// ─────────────────────────────────────────────────────────────

// Configuration
export { init, flush, isEnabled } from './core/config';

// Trace hierarchy
export { trace, span, getTraceContext } from './core/context';

// Manual span capture (lower-level API)
export { captureSpan } from './core/capture';

// Generic observe (auto-detects provider)
export { observe, createObserve } from './observe';

// ─────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────

export type {
  LelemonConfig,
  ServiceConfig,
  SDKTelemetry,
  ObserveOptions,
  ProviderName,
  SpanType,
  CaptureSpanOptions,
} from './core/types';

export type { TraceContext, TraceOptions, SpanOptions, StyleOptions } from './core/context';
