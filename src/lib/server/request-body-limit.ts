export const MAX_CONTACT_FORM_BYTES = 8192;

export class PayloadTooLargeError extends Error {
	constructor(message = 'Submission payload is too large.') {
		super(message);
		this.name = 'PayloadTooLargeError';
	}
}

/**
 * Streams a POST request body up to `maxBytes` before parsing `FormData`.
 * Enforces the limit even when `Content-Length` is absent, chunked, or spoofed.
 */
export async function readFormDataWithLimit(
	request: Request,
	maxBytes: number = MAX_CONTACT_FORM_BYTES
): Promise<FormData> {
	const contentLengthHeader = request.headers.get('content-length');
	if (contentLengthHeader !== null) {
		const contentLength = Number(contentLengthHeader);
		if (Number.isFinite(contentLength) && contentLength > maxBytes) {
			throw new PayloadTooLargeError();
		}
	}

	if (!request.body) {
		return request.formData();
	}

	const reader = request.body.getReader();
	const chunks: Uint8Array[] = [];
	let totalBytes = 0;

	try {
		while (true) {
			const { done, value } = await reader.read();
			if (done) break;
			if (!value || value.byteLength === 0) continue;

			totalBytes += value.byteLength;
			if (totalBytes > maxBytes) {
				await reader.cancel().catch(() => {});
				throw new PayloadTooLargeError();
			}
			chunks.push(value);
		}
	} finally {
		reader.releaseLock();
	}

	const combined = new Uint8Array(totalBytes);
	let offset = 0;
	for (const chunk of chunks) {
		combined.set(chunk, offset);
		offset += chunk.byteLength;
	}

	const headers = new Headers();
	const contentType = request.headers.get('content-type');
	if (contentType) {
		headers.set('content-type', contentType);
	}

	return new Request(request.url, {
		method: request.method,
		headers,
		body: combined
	}).formData();
}
