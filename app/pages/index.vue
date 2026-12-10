<script setup lang="ts">
const foundations = [
  {
    number: '01',
    title: 'Characters',
    description: 'The identities through which people participate and express themselves.'
  },
  {
    number: '02',
    title: 'Content',
    description: 'Stories, thoughts, questions, and experiences shared by Characters.'
  },
  {
    number: '03',
    title: 'Relationships',
    description: 'Connections and interactions that grow between Characters.'
  },
  {
    number: '04',
    title: 'Communities',
    description: 'Shared spaces where Characters gather and participate together.'
  }
]
</script>

<template>
  <main class="page-shell">
    <header class="site-header">
      <NuxtLink class="wordmark" to="/" aria-label="Ekqio home">ekqio<span>.</span></NuxtLink>
      <span class="header-note">A social platform in the making</span>
    </header>

    <section class="intro-section" aria-labelledby="page-title">
      <p class="eyebrow">A connected social universe</p>
      <h1 id="page-title">Social life, shaped by <span>Characters.</span></h1>
      <p class="intro-copy">
        Ekqio brings Characters, content, relationships, and communities together
        in one interconnected social platform.
      </p>
      <p class="principle">The first step to impacting is to listen.</p>
    </section>

    <section class="foundations-section" aria-labelledby="foundations-title">
      <div class="section-heading">
        <p class="eyebrow">The foundations</p>
        <h2 id="foundations-title">Four parts. One social ecosystem.</h2>
      </div>

      <div class="foundation-grid">
        <article
          v-for="foundation in foundations"
          :key="foundation.number"
          class="foundation-card"
        >
          <span class="card-number">{{ foundation.number }}</span>
          <h3>{{ foundation.title }}</h3>
          <p>{{ foundation.description }}</p>
        </article>
      </div>
    </section>

    <footer class="site-footer">
      <span>Ekqio</span>
      <span>Building the foundation, one decision at a time.</span>
    </footer>
  </main>
</template>
