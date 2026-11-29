import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { contactFormSchema } from './contact-form-schema';

describe('contactFormSchema', () => {
	it('accepts valid contact submission with consent', () => {
		const result = contactFormSchema.safeParse({
			name: 'Rishabh Test',
			email: 'test@example.com',
			subject: 'Security Collaboration',
			message: 'Hello Rishabh, reaching out regarding an application security project.',
			consent: true,
			website: ''
		});
		expect(result.success).toBe(true);
	});

	it('rejects invalid email and missing consent', () => {
		const result = contactFormSchema.safeParse({
			name: '',
			email: 'not-an-email',
			subject: 'Hi',
			message: 'short',
			consent: false,
			website: ''
		});
		expect(result.success).toBe(false);
		if (!result.success) {
			const fields = z.flattenError(result.error).fieldErrors;
			expect(fields.name).toBeDefined();
			expect(fields.email).toBeDefined();
			expect(fields.message).toBeDefined();
			expect(fields.consent).toBeDefined();
		}
	});

	it('rejects honeypot spam submissions', () => {
		const result = contactFormSchema.safeParse({
			name: 'Bot',
			email: 'bot@example.com',
			subject: 'Spam',
			message: 'Automated spam message content.',
			consent: true,
			website: 'https://spam.example'
		});
		expect(result.success).toBe(false);
	});

	it('accepts exact maximum-length boundaries for all fields', () => {
		const result = contactFormSchema.safeParse({
			name: 'a'.repeat(50),
			email: `${'a'.repeat(38)}@example.com`,
			subject: 's'.repeat(80),
			message: 'm'.repeat(500),
			consent: true,
			website: ''
		});
		expect(result.success).toBe(true);
	});

	it('rejects over-limit maximum-length boundaries', () => {
		const result = contactFormSchema.safeParse({
			name: 'a'.repeat(51),
			email: `${'a'.repeat(40)}@example.com`,
			subject: 's'.repeat(81),
			message: 'm'.repeat(501),
			consent: true,
			website: ''
		});
		expect(result.success).toBe(false);
		if (!result.success) {
			const fields = z.flattenError(result.error).fieldErrors;
			expect(fields.name).toBeDefined();
			expect(fields.email).toBeDefined();
			expect(fields.subject).toBeDefined();
			expect(fields.message).toBeDefined();
		}
	});

	it('rejects malformed non-object or wrong-type payloads', () => {
		expect(contactFormSchema.safeParse(null).success).toBe(false);
		expect(
			contactFormSchema.safeParse({
				name: 123,
				email: null,
				subject: [],
				message: {},
				consent: 'true',
				website: ''
			}).success
		).toBe(false);
	});
});
