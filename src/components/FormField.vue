<script setup>
defineProps({
  name: { type: String, required: true },
  label: { type: String, required: true },
  type: { type: String, default: 'text' },
  autocomplete: String,
  required: Boolean,
  multiline: Boolean,
  error: String,
});
const model = defineModel({ type: String, required: true });
</script>

<template>
  <div class="field">
    <label :for="`order-${name}`">{{ label }}</label>
    <textarea v-if="multiline" :id="`order-${name}`" v-model="model" :name="name"
      rows="3" maxlength="500" :aria-invalid="Boolean(error)" :aria-describedby="error ? `error-${name}` : undefined"></textarea>
    <input v-else :id="`order-${name}`" v-model="model" :name="name" :type="type" :autocomplete="autocomplete"
      :required="required" :aria-invalid="Boolean(error)" :aria-describedby="error ? `error-${name}` : undefined">
    <span v-if="error" :id="`error-${name}`" class="field-error">{{ error }}</span>
  </div>
</template>
