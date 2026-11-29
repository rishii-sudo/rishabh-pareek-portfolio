<script lang="ts">
	import Footer from '$lib/components/home/sections/footer.svelte';
	import { profile } from '$lib/data/profile';
</script>

<svelte:head>
	<title>Privacy Policy — {profile.name}</title>
	<meta
		name="description"
		content="Privacy Policy describing how contact form inquiries are handled on {profile.name}'s portfolio."
	/>
</svelte:head>

<main class="policy-page">
	<article>
		<a class="back-link" href="/">← Back to Portfolio</a>
		<h1>Privacy Policy</h1>
		<p>
			This personal portfolio website for <strong>{profile.name}</strong> does not run third-party
			advertising trackers or analytics cookies.
		</p>
		<h2>Contact Form Data</h2>
		<p>
			When you submit the contact form, your name, email address, subject, and message are used solely
			to deliver and respond to your inquiry. Your details are not sold or used for marketing.
		</p>
		<p>
			When browser-side delivery is configured, form submissions are transmitted through FormSubmit
			solely to forward your message to my inbox. For non-JavaScript submissions or fallback
			configurations, messages may be routed through SendGrid if enabled on the server; otherwise,
			the form provides a <code>mailto:</code> link that opens your own email client so you can send
			the message directly without third-party form relay.
		</p>
		<h2>Contact</h2>
		<p>
			For any privacy questions, please reach out to
			<a href={`mailto:${profile.email}`}>{profile.email}</a>.
		</p>
	</article>
</main>
<Footer />

<style lang="scss">
	.policy-page {
		background-color: var(--color-bg-dark);
		padding: var(--spacing-xxl) var(--spacing-page-inset);
		min-height: 70vh;
	}

	article {
		max-width: 720px;
		background-color: var(--color-bg-light);
		padding: var(--spacing-xl);
		border-radius: var(--border-radius-s);
		display: flex;
		flex-direction: column;
		gap: var(--spacing-m);
		letter-spacing: var(--letter-spacing-s);
	}

	.back-link {
		display: inline-flex;
		align-items: center;
		align-self: flex-start;
		min-height: 44px;
		padding: 0 4px;
		color: var(--color-secondary);
		text-decoration: none;
		font-weight: 600;
		font-size: 0.9rem;
		border-radius: var(--border-radius-s);

		&:focus-visible {
			outline: 2px solid var(--color-primary);
			outline-offset: 2px;
		}
	}

	article a:focus-visible {
		outline: 2px solid var(--color-primary);
		outline-offset: 2px;
		border-radius: var(--border-radius-s);
	}

	h1 {
		color: var(--color-primary);
		font-size: var(--font-size-h2);
	}

	h2 {
		color: var(--color-primary);
		font-size: var(--font-size-h3);
		margin-top: var(--spacing-s);
	}

	p {
		line-height: var(--line-height-large);
		color: var(--color-text-on-bg-light);
	}
</style>
