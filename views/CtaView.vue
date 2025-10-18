<!-- src/views/CtaView.vue -->
<template>
  <section id="cta" class="wrapper section-lines">
    <div class="container">
      <span class="section-number">04</span>
      <code class="code-tag code-tag--right">CallToAction.vue</code>
      <div class="cta__message">
        <h4>Interested in the future of JavaScript tooling and want to stay ahead of the curve?</h4>
        <h4>We’d love to talk to you.</h4>
      </div>
      <div class="cta__button">
        <a target="_blank" href="https://forms.gle/WQgjyzYJpwurpxWKA">
          <button>Contact us</button>
        </a>
        <img src="/button-callouts.svg" aria-hidden="true" alt="callouts from contact button" />
        <code class="code--small code__1">ContactButton.vue</code>
        <code class="code--small code__2">served in 13ms</code>
        <code class="code--small code__3">@click=”contact”</code>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// No props/state needed.
</script>

<style scoped>
#cta {
  padding: 100px 0;
  text-align: center;
  background: #000;
  color: #fff;
}
#cta .section-number {
  font-family: 'Satoshi', sans-serif;
  font-size: 3rem;
  color: #bc35fe;
  display: block;
  margin-bottom: 20px;
}
#cta code {
  font-family: 'IBM Plex Mono', monospace;
  color: #bc35fe;
  margin-bottom: 40px;
  display: block;
}
#cta h4 {
  font-family: 'Satoshi', sans-serif;
  font-size: 1.5rem;
  margin-bottom: 20px;
}
#cta button {
  background: #bc35fe;
  color: #fff;
  border: none;
  padding: 15px 30px;
  font-family: 'Satoshi', sans-serif;
  font-size: 1rem;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.3s;
}
#cta button:hover {
  background: #a12ede;
}
</style>