<script lang="ts">
	import { onMount } from 'svelte';
	import { skillCategories } from '$lib/data/skills';
	import { getGsap, prefersReducedMotion } from '$lib/util/gsap';
	import SkillIcon from './skill-icon.svelte';

	let sectionRef: HTMLElement | undefined = $state();

	const totalSkills = skillCategories.reduce((sum, cat) => sum + cat.skills.length, 0);

	onMount(() => {
		if (!sectionRef || prefersReducedMotion()) return;

		const { gsap, ScrollTrigger } = getGsap();
		const ctx = gsap.context(() => {
			const rows = sectionRef?.querySelectorAll('.editorial-row') ?? [];

			rows.forEach((row) => {
				const divider = row.querySelector('.row-divider');
				const heading = row.querySelector('.row-meta');
				const tokens = row.querySelectorAll('.skill-token');

				const tl = gsap.timeline({
					scrollTrigger: {
						trigger: row,
						start: 'top 86%',
						once: true
					}
				});

				if (divider) {
					tl.from(
						divider,
						{
							scaleX: 0,
							transformOrigin: 'left center',
							duration: 0.5,
							ease: 'power2.out',
							clearProps: 'transform'
						},
						0
					);
				}

				if (heading) {
					tl.from(
						heading,
						{
							y: 10,
							duration: 0.38,
							ease: 'power2.out',
							clearProps: 'transform'
						},
						0.06
					);
				}

				if (tokens.length > 0) {
					tl.from(
						tokens,
						{
							y: 8,
							duration: 0.3,
							stagger: 0.02,
							ease: 'power2.out',
							clearProps: 'transform'
						},
						0.1
					);
				}
			});
		}, sectionRef);

		ScrollTrigger.refresh();

		return () => ctx.revert();
	});
</script>

<section id="skills" bind:this={sectionRef}>
	<div class="section-header">
		<h2>I'M GOOD AT THIS</h2>
		<p class="arsenal-caption">
			Technical Arsenal — {totalSkills} security tools, offensive methodologies, languages, and
			platforms gathered in one place.
		</p>
	</div>

	<div class="editorial-list">
		{#each skillCategories as cat, idx (cat.id)}
			<div class="editorial-row">
				<div class="row-divider" aria-hidden="true"></div>

				<div class="row-content">
					<div class="row-meta">
						<div class="meta-heading">
							<span class="row-index">{String(idx + 1).padStart(2, '0')}</span>
							<h3>{cat.label}</h3>
						</div>
						<p class="row-summary">{cat.summary}</p>
					</div>

					<ul class="row-skills" aria-label={`${cat.label} skills`}>
						{#each cat.skills as skill (skill)}
							<li class="skill-item">
								<button
									type="button"
									class="skill-token"
									aria-label={`${skill} (${cat.label})`}
								>
									<span class="token-icon" aria-hidden="true">
										<SkillIcon name={skill} />
									</span>
									<span class="token-label">{skill}</span>
								</button>
							</li>
						{/each}
					</ul>
				</div>
			</div>
		{/each}
		<div class="row-divider row-divider--end" aria-hidden="true"></div>
	</div>

	<div class="cv-cta">
		<div class="cv-copy">
			<h3>Interested in my experience?</h3>
			<p>Explore my background, security projects, and technical experience.</p>
		</div>
		<a class="cv-button" href="/Rishabh-Pareek-CV.pdf" download="Rishabh-Pareek-CV.pdf">
			<span>Download My CV</span>
			<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
				<path
					fill="currentColor"
					d="M12 16l-5-5h3V4h4v7h3l-5 5zm-7 2h14v2H5v-2z"
				/>
			</svg>
		</a>
	</div>
</section>

<style lang="scss">
	section {
		width: 100%;
		background-color: var(--color-bg-light);
		display: grid;
		grid-template-columns: repeat(8, 1fr);
		gap: var(--spacing-l);
		color: var(--color-text-on-bg-light);
		padding: var(--spacing-xxl) 0;
	}

	.section-header {
		grid-column: 2 / 8;
		display: flex;
		flex-direction: column;
		gap: var(--spacing-s);
	}

	h2 {
		line-height: var(--line-height-large);
	}

	.arsenal-caption {
		font-size: 0.95rem;
		color: var(--color-light-fade);
		letter-spacing: var(--letter-spacing-s);
		line-height: var(--line-height-large);
	}

	.editorial-list {
		grid-column: 2 / 8;
		display: flex;
		flex-direction: column;
	}

	.editorial-row {
		display: flex;
		flex-direction: column;
	}

	.row-divider {
		width: 100%;
		height: 1px;
		background-color: color-mix(in srgb, var(--color-primary) 16%, transparent);
	}

	.row-content {
		display: grid;
		grid-template-columns: minmax(220px, 34%) minmax(0, 1fr);
		gap: var(--spacing-xl);
		align-items: start;
		padding: var(--spacing-xl) 0;
	}

	.row-meta {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-xs);
	}

	.meta-heading {
		display: flex;
		align-items: baseline;
		gap: var(--spacing-s);

		h3 {
			font-size: 1.05rem;
			font-weight: 700;
			color: var(--color-primary);
			letter-spacing: var(--letter-spacing-s);
		}
	}

	.row-index {
		font-size: 0.75rem;
		font-weight: 700;
		color: var(--color-secondary);
		letter-spacing: var(--letter-spacing-m);
	}

	.row-summary {
		font-size: 0.875rem;
		color: var(--color-light-fade);
		line-height: var(--line-height-large);
		letter-spacing: var(--letter-spacing-s);
	}

	.row-skills {
		list-style: none;
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: var(--spacing-s) var(--spacing-l);
	}

	.skill-item {
		min-width: 0;
	}

	.skill-token {
		position: relative;
		display: inline-flex;
		align-items: center;
		gap: 10px;
		min-height: 44px;
		padding: 6px 2px;
		background: transparent;
		border: none;
		text-align: left;
		cursor: pointer;

		&::after {
			content: '';
			position: absolute;
			left: 0;
			bottom: 2px;
			width: 0;
			height: 1.5px;
			background-color: var(--color-secondary);
			transition: width 0.22s ease;
		}

		&:hover,
		&:focus-visible {
			&::after {
				width: 100%;
			}

			.token-label {
				color: var(--color-secondary);
			}
		}

		&:focus-visible {
			outline: 2px solid var(--color-primary);
			outline-offset: 4px;
			border-radius: var(--border-radius-s);
		}
	}

	.token-icon {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 24px;
		height: 24px;
		flex-shrink: 0;

		:global(svg) {
			width: 22px;
			height: 22px;
		}
	}

	.token-label {
		font-size: 0.88rem;
		font-weight: 500;
		line-height: 1.3;
		color: var(--color-primary);
		letter-spacing: 0.01em;
		transition: color 0.2s ease;
	}

	.cv-cta {
		grid-column: 2 / 8;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--spacing-l);
		padding-top: var(--spacing-xl);
	}

	.cv-copy {
		display: flex;
		flex-direction: column;
		gap: 6px;

		h3 {
			font-size: 1.1rem;
			font-weight: 700;
			color: var(--color-primary);
			letter-spacing: var(--letter-spacing-s);
		}

		p {
			font-size: 0.9rem;
			color: var(--color-light-fade);
			line-height: var(--line-height-large);
			letter-spacing: var(--letter-spacing-s);
		}
	}

	.cv-button {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: var(--spacing-s);
		min-height: 44px;
		padding: 12px var(--spacing-xl);
		background-color: var(--color-primary);
		color: var(--color-text-on-primary);
		text-decoration: none;
		font-size: 0.9rem;
		font-weight: 600;
		letter-spacing: var(--letter-spacing-s);
		border-radius: var(--border-radius-s);
		flex-shrink: 0;
		transition:
			background-color 0.2s ease,
			transform 0.2s ease;

		&:hover {
			background-color: var(--color-secondary);
			transform: translateY(-1px);
		}

		&:focus-visible {
			outline: 2px solid var(--color-primary);
			outline-offset: 3px;
			background-color: var(--color-secondary);
		}
	}

	@media screen and (max-width: 1080px) {
		.row-content {
			grid-template-columns: minmax(200px, 36%) minmax(0, 1fr);
			gap: var(--spacing-l);
		}

		.row-skills {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: var(--spacing-s) var(--spacing-m);
		}
	}

	@media screen and (max-width: 768px) {
		section {
			padding: var(--spacing-xxl) var(--spacing-m);
			display: flex;
			flex-direction: column;
		}

		.row-content {
			grid-template-columns: minmax(0, 1fr);
			gap: var(--spacing-m);
			padding: var(--spacing-l) 0;
		}

		.row-skills {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: var(--spacing-xs) var(--spacing-m);
		}

		.cv-cta {
			flex-direction: column;
			align-items: flex-start;
			gap: var(--spacing-m);
		}

		.cv-button {
			width: 100%;
		}
	}

	@media screen and (max-width: 440px) {
		.row-skills {
			grid-template-columns: minmax(0, 1fr);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.skill-token::after,
		.token-label,
		.cv-button {
			transition: none;
		}

		.cv-button:hover {
			transform: none;
		}
	}
</style>
