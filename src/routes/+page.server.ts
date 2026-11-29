import { env } from '$env/dynamic/private';
import { profile } from '$lib/data/profile';
import { deliverContactMessage } from '$lib/server/contact-mailer';
import {
	MAX_CONTACT_FORM_BYTES,
	PayloadTooLargeError,
	readFormDataWithLimit
} from '$lib/server/request-body-limit';
import { contactFormSchema } from '$lib/util/contact-form-schema';
import { fail } from '@sveltejs/kit';
import { z } from 'zod';
import type { Actions } from './$types';

export const actions: Actions = {
	default: async ({ request, fetch }) => {
		let formData: FormData;
		try {
			formData = await readFormDataWithLimit(request, MAX_CONTACT_FORM_BYTES);
		} catch (error) {
			if (error instanceof PayloadTooLargeError) {
				return fail(413, {
					message: error.message
				});
			}
			return fail(400, {
				message: 'Unable to read form submission.'
			});
		}

		const raw = {
			name: String(formData.get('name') ?? ''),
			email: String(formData.get('email') ?? ''),
			subject: String(formData.get('subject') ?? ''),
			message: String(formData.get('message') ?? ''),
			consent: formData.get('consent') === 'on',
			website: String(formData.get('website') ?? '')
		};

		if (
			raw.name.length > 200 ||
			raw.email.length > 200 ||
			raw.subject.length > 300 ||
			raw.message.length > 2000 ||
			raw.website.length > 200
		) {
			return fail(413, {
				message: 'Submission payload exceeds allowed field limits.'
			});
		}

		const parsed = contactFormSchema.safeParse(raw);
		if (!parsed.success) {
			return fail(400, {
				errors: z.flattenError(parsed.error).fieldErrors,
				values: {
					name: raw.name,
					email: raw.email,
					subject: raw.subject,
					message: raw.message
				}
			});
		}

		const result = await deliverContactMessage({
			data: parsed.data,
			recipientEmail: profile.email,
			env: {
				SENDGRID_API_KEY: env.SENDGRID_API_KEY,
				CONTACT_FROM_EMAIL: env.CONTACT_FROM_EMAIL,
				CONTACT_TO_EMAIL: env.CONTACT_TO_EMAIL
			},
			fetchFn: fetch
		});

		if (result.delivered) {
			return {
				success: true,
				message: result.message
			};
		}

		return {
			success: false,
			mailtoFallback: result.mailtoFallback,
			message: result.message
		};
	}
};
