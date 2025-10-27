<template>
  <div class="app">
    <header>
      <h1>Vue 3 + Spring Boot 示例应用</h1>
    </header>
    <main>
      <router-view />
    </main>
    <footer>
      <p>&copy; 2024 Vue 3 + Spring Boot Application</p>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

header {
  background-color: #2c3e50;
  color: white;
  padding: 1rem 0;
  text-align: center;
}

main {
  flex: 1;
  padding: 2rem 0;
}

footer {
  background-color: #2c3e50;
  color: white;
  padding: 1rem 0;
  text-align: center;
  margin-top: 2rem;
}
</style>