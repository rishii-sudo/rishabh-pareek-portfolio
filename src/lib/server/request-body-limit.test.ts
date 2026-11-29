import { describe, expect, it } from 'vitest';
import { PayloadTooLargeError, readFormDataWithLimit } from './request-body-limit';

describe('readFormDataWithLimit', () => {
	it('parses application/x-www-form-urlencoded requests within limit', async () => {
		const body = new URLSearchParams({
			name: 'Rishabh Test',
			email: 'test@example.com',
			subject: 'Security Inquiry',
			message: 'Testing urlencoded form submission.',
			consent: 'on',
			website: ''
		}).toString();

		const req = new Request('http://localhost/', {
			method: 'POST',
			headers: { 'content-type': 'application/x-www-form-urlencoded' },
			body
		});

		const formData = await readFormDataWithLimit(req, 8192);
		expect(formData.get('name')).toBe('Rishabh Test');
		expect(formData.get('consent')).toBe('on');
	});

	it('parses multipart/form-data requests within limit', async () => {
		const fd = new FormData();
		fd.set('name', 'Rishabh Multipart');
		fd.set('email', 'test@example.com');
		fd.set('subject', 'Multipart Test');
		fd.set('message', 'Testing multipart/form-data submission.');
		fd.set('consent', 'on');
		fd.set('website', '');

		const req = new Request('http://localhost/', {
			method: 'POST',
			body: fd
		});

		const parsed = await readFormDataWithLimit(req, 8192);
		expect(parsed.get('name')).toBe('Rishabh Multipart');
		expect(parsed.get('subject')).toBe('Multipart Test');
	});

	it('rejects requests when Content-Length exceeds maxBytes', async () => {
		const req = new Request('http://localhost/', {
			method: 'POST',
			headers: {
				'content-type': 'application/x-www-form-urlencoded',
				'content-length': '9000'
			},
			body: 'name=test'
		});

		await expect(readFormDataWithLimit(req, 8192)).rejects.toBeInstanceOf(PayloadTooLargeError);
	});

	it('rejects oversized chunked streams without Content-Length and cancels reader', async () => {
		let cancelled = false;
		let pulled = 0;
		const stream = new ReadableStream<Uint8Array>({
			pull(controller) {
				pulled += 1;
				if (pulled <= 3) {
					controller.enqueue(new Uint8Array(5000).fill(96 + pulled));
				} else {
					controller.close();
				}
			},
			cancel() {
				cancelled = true;
			}
		});

		const req = new Request('http://localhost/', {
			method: 'POST',
			headers: { 'content-type': 'application/x-www-form-urlencoded' },
			body: stream,
			duplex: 'half'
		} as RequestInit);

		await expect(readFormDataWithLimit(req, 8192)).rejects.toBeInstanceOf(PayloadTooLargeError);
		expect(cancelled).toBe(true);
		expect(pulled).toBeLessThan(3);
	});

	it('propagates stream errors cleanly', async () => {
		const stream = new ReadableStream<Uint8Array>({
			start(controller) {
				controller.error(new Error('Stream aborted'));
			}
		});

		const req = new Request('http://localhost/', {
			method: 'POST',
			headers: { 'content-type': 'application/x-www-form-urlencoded' },
			body: stream,
			duplex: 'half'
		} as RequestInit);

		await expect(readFormDataWithLimit(req, 8192)).rejects.toThrow('Stream aborted');
	});
});
