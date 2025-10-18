<!-- src/views/InvestorsView.vue -->
<template>
  <section id="investors" class="wrapper section-lines">
    <div class="container">
      <span class="section-number">03</span>
      <div class="investor__intro">
        <h2>Our Investors</h2>
        <p>We are backed by some of the most accomplished and experienced investors in the developer tools space.</p>
      </div>
      <ul class="investor__logos">
        <li v-for="investor in mainInvestors" :key="investor.name">
          <a :href="investor.url" target="_blank">
            <img :src="investor.logo" :alt="investor.name" />
          </a>
        </li>
      </ul>
      <ul class="investor__grid">
        <li v-for="person in people" :key="person.name">
          <span>{{ person.name }}</span>
          <span>{{ person.role }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
interface MainInvestor { name: string; url: string; logo: string; }
interface Person { name: string; role: string; }

const mainInvestors: MainInvestor[] = [
  { name: 'Accel', url: 'https://www.accel.com/', logo: '/investors/accel.svg' },
  { name: 'Amplify', url: 'https://www.amplifypartners.com/', logo: '/investors/amplify.svg' }
];

const people: Person[] = [
  { name: 'Tom Preston-Werner', role: 'Preston-Werner Ventures' },
  // Add all others
];
</script>

<style scoped>
#investors {
  padding: 100px 0;
}
#investors .section-number {
  font-family: 'Satoshi', sans-serif;
  font-size: 3rem;
  color: #bc35fe;
  display: block;
  margin-bottom: 20px;
}
#investors h2 {
  font-family: 'Satoshi', sans-serif;
  font-size: 2.5rem;
  margin-bottom: 20px;
}
#investors p {
  font-size: 1.125rem;
  color: #666;
  margin-bottom: 40px;
}
.investor__logos {
  display: flex;
  justify-content: center;
  gap: 40px;
  margin-bottom: 60px;
  list-style: none;
}
.investor__logos img {
  height: 50px;
}
.investor__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 40px;
  list-style: none;
}
.investor__grid li {
  text-align: center;
}
.investor__grid span:first-child {
  display: block;
  font-family: 'Satoshi', sans-serif;
  font-weight: 700;
  font-size: 1.125rem;
  margin-bottom: 5px;
}
.investor__grid span:last-child {
  font-size: 0.875rem;
  color: #666;
}
</style>