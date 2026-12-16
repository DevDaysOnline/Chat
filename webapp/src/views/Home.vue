<template>
  <div class="home">
    <img alt="Vue logo" src="../assets/logo.png" />
    <h2>Hello {{ name }}</h2>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue"
  ;
export default defineComponent({
  data() {
    return {
      name: ""
    };
  }
});
</script>
