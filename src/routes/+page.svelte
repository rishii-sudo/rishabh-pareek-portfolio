<script lang="ts">
	import HeroSection from '$lib/components/home/sections/hero.section.svelte';
	import SkillsSection from '$lib/components/home/sections/skills/skills.section.svelte';
	import WorkSection from '$lib/components/home/sections/my-work/work.section.svelte';
	import ExperienceSection from '$lib/components/home/sections/experience/experience.section.svelte';
	import ResearchLogSection from '$lib/components/home/sections/research-log/research-log.section.svelte';
	import ContactMeSection from '$lib/components/home/sections/contact/contact-me.section.svelte';
	import Footer from '$lib/components/home/sections/footer.svelte';
	import { profile } from '$lib/data/profile';

	let { form } = $props();
</script>

<svelte:head>
	<title>{profile.name} — Cybersecurity &amp; Security Research</title>
	<meta name="description" content={profile.introduction} />
	<meta property="og:type" content="website" />
	<meta property="og:title" content="{profile.name} — Cybersecurity &amp; Security Research" />
	<meta property="og:description" content={profile.introduction} />
	<meta property="og:image" content="https://rishabh-pareek-portfolio.vercel.app/og-image.png" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="{profile.name} — Cybersecurity &amp; Security Research" />
	<meta name="twitter:description" content={profile.introduction} />
	<meta name="twitter:image" content="https://rishabh-pareek-portfolio.vercel.app/og-image.png" />
</svelte:head>

<main>
	<HeroSection />
	<SkillsSection />
	<WorkSection />
	<ExperienceSection />
	<ResearchLogSection />
	<ContactMeSection {form} />
	<Footer />
</main>
