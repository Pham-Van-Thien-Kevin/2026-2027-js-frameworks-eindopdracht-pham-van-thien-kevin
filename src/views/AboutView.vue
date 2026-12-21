<script setup lang="ts">
import StatList from '@/components/StatList.vue'
import TechnologyCard from '@/components/TechnologyCard.vue'
import ValueCard from '@/components/ValueCard.vue'
import { getChairViewImage, useChairs } from '@/composables/useChairs'
import { COLLECTION_HASH, FEATURED_CHAIR_ID, SITE_NAME } from '@/config/site'
import { COMPANY_VALUES, LAB_TECHNOLOGIES, STORY_PARAGRAPHS } from '@/data/about'
import { getCollectionStats } from '@/utils/chair-info'
import { getLabImage } from '@/utils/lab-image'

const { getChairs, getChairById, getChairsWithFeature } = useChairs()

const featuredChair = getChairById(FEATURED_CHAIR_ID)
const stats = getCollectionStats(getChairs())
const collectionRoute = { name: 'home', hash: COLLECTION_HASH }

const values = COMPANY_VALUES.map((value) => ({
  title: value.title,
  text: value.text,
  image: featuredChair
    ? getChairViewImage(featuredChair, value.view)
    : { src: null, alt: value.title },
}))

const technologies = LAB_TECHNOLOGIES.map((technology) => ({
  title: technology.title,
  text: technology.text,
  image: getLabImage(technology.view),
  chairs: getChairsWithFeature(technology.keyword),
}))
</script>

<template>
  <article class="about">
    <header class="about__intro container">
      <p class="about__eyebrow label">About {{ SITE_NAME }}</p>
      <h1 class="about__title">A house for good chairs</h1>
      <p class="about__lead">
        We are a small, independent curator of gaming chairs. We do not make chairs: we choose them,
        test them in our own lab and stand behind every one we sell.
      </p>
    </header>

    <section class="about__story container" aria-labelledby="story-heading">
      <h2 id="story-heading" class="about__heading">Why we started</h2>
      <div class="about__story-text">
        <p v-for="paragraph in STORY_PARAGRAPHS" :key="paragraph">{{ paragraph }}</p>
      </div>
    </section>

    <section class="about__numbers container" aria-labelledby="numbers-heading">
      <h2 id="numbers-heading" class="visually-hidden">The collection in numbers</h2>
      <StatList :stats="stats" />
    </section>

    <section class="about__values" aria-labelledby="values-heading">
      <div class="container">
        <h2 id="values-heading" class="about__heading about__heading--center">What we look for</h2>
        <ul class="about__value-list">
          <li v-for="value in values" :key="value.title">
            <ValueCard :title="value.title" :text="value.text" :image="value.image" />
          </li>
        </ul>
      </div>
    </section>

    <section class="about__lab container" aria-labelledby="lab-heading">
      <div class="about__lab-intro">
        <p class="about__eyebrow label">Research</p>
        <h2 id="lab-heading" class="about__heading">From our lab</h2>
        <p class="about__lab-text">
          Before a chair enters the collection, it spends weeks in our lab. Along the way we
          researched the technologies below and now work with makers to build them in.
        </p>
      </div>
      <ul class="about__technology-list">
        <li v-for="technology in technologies" :key="technology.title">
          <TechnologyCard
            :title="technology.title"
            :text="technology.text"
            :image="technology.image"
            :chairs="technology.chairs"
          />
        </li>
      </ul>
    </section>

    <section class="about__cta container" aria-labelledby="cta-heading">
      <h2 id="cta-heading" class="about__heading">Find your chair</h2>
      <p class="about__cta-text">Every chair in the collection can be configured to fit you.</p>
      <RouterLink :to="collectionRoute" class="button button--solid">
        Explore the collection
      </RouterLink>
    </section>
  </article>
</template>

<style scoped>
.about__intro {
  display: grid;
  gap: var(--space-4);
  padding-block: var(--space-8) var(--space-7);
}

.about__eyebrow {
  color: var(--accent);
}

.about__title {
  max-width: 14ch;
  font-size: var(--text-3xl);
  text-wrap: balance;
}

.about__lead {
  max-width: var(--measure);
  font-size: var(--text-lg);
  color: var(--muted);
}

.about__heading {
  font-size: var(--text-xl);
}

.about__heading--center {
  text-align: center;
}

.about__story {
  display: grid;
  gap: var(--space-4);
  padding-block: var(--space-7);
  border-top: var(--border);
}

.about__story-text {
  display: grid;
  gap: var(--space-3);
  max-width: var(--measure);
  font-size: var(--text-lg);
}

.about__numbers {
  padding-block: var(--space-6) var(--space-7);
  text-align: center;
}

.about__values {
  padding-block: var(--space-8);
  background-color: var(--ink);
  color: var(--on-ink);
}

.about__value-list {
  display: grid;
  gap: var(--space-6) var(--space-5);
  margin-top: var(--space-6);
}

.about__lab {
  display: grid;
  gap: var(--space-6);
  padding-block: var(--space-8) var(--space-7);
}

.about__lab-intro {
  display: grid;
  align-content: start;
  gap: var(--space-3);
}

.about__lab-text {
  max-width: var(--measure);
  color: var(--muted);
}

.about__technology-list {
  display: grid;
  gap: var(--space-6) var(--space-5);
  counter-reset: technology;
}

.about__cta {
  display: grid;
  justify-items: center;
  gap: var(--space-4);
  padding-block: var(--space-7) 0;
  border-top: var(--border);
  text-align: center;
}

.about__cta-text {
  color: var(--muted);
}

@media (min-width: 48rem) {
  .about__value-list,
  .about__technology-list {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 64rem) {
  .about__story {
    grid-template-columns: 1fr 2fr;
  }

  .about__value-list {
    grid-template-columns: repeat(3, 1fr);
  }

  .about__lab {
    grid-template-columns: 1fr 2fr;
  }
}
</style>
