/**
 * Sanitize error messages by redacting sensitive information like API keys.
 * @param text The error message or text to sanitize.
 * @returns The sanitized text.
 */
export function sanitizeError(text: string): string {
	if (!text) {
		return "";
	}
	// Redact OpenAI-like keys (sk-...)
	let sanitized = text.replace(/sk-[a-zA-Z0-9]{32,}/g, "sk-***");
	// Redact Bearer tokens
	sanitized = sanitized.replace(/Bearer\s+[a-zA-Z0-9-._~+/]+=*/g, "Bearer ***");
	// Redact x-api-key headers if they appear in text
	sanitized = sanitized.replace(/x-api-key:\s*[a-zA-Z0-9-._~+/]+=*/gi, "x-api-key: ***");
	// Redact generic key patterns in JSON
	// "key": "..." or "apiKey": "..."
	sanitized = sanitized.replace(/("api_?key"\s*:\s*")[^"]+"/gi, '$1***"');
	return sanitized;
}
