<template>
  <v-dialog
    v-model="isOpen"
    max-width="560"
  >
    <v-card title="Add Rocket">
      <v-form
        ref="form"
        @submit.prevent="submit"
      >
        <v-card-text>
          <v-text-field
            v-model="fields.name"
            label="Rocket name *"
            :rules="[rules.required]"
            variant="outlined"
            class="mb-2"
          />
          <v-text-field
            v-model="fields.imageUrl"
            label="Image URL"
            placeholder="https://example.com/rocket.jpg"
            :rules="[rules.url]"
            variant="outlined"
            class="mb-2"
          />
          <v-textarea
            v-model="fields.description"
            label="Description"
            variant="outlined"
            rows="3"
            auto-grow
            class="mb-2"
          />
          <v-text-field
            v-model="fields.costPerLaunch"
            label="Launch cost (USD)"
            :rules="[rules.cost]"
            inputmode="numeric"
            variant="outlined"
            class="mb-2"
          />
          <v-text-field
            v-model="fields.country"
            label="Country"
            placeholder="USA"
            variant="outlined"
            class="mb-2"
          />
          <v-text-field
            v-model="fields.firstFlight"
            label="First flight"
            type="date"
            variant="outlined"
          />
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn
            text="Cancel"
            @click="isOpen = false"
          />
          <v-btn
            type="submit"
            color="primary"
            variant="flat"
            :loading="isSubmitting"
            text="Add Rocket"
          />
        </v-card-actions>
      </v-form>
    </v-card>
  </v-dialog>
</template>

<script lang="ts" setup>
  import { reactive, ref, watch } from 'vue'
  import type { VForm } from 'vuetify/components'
  import type { NewRocketInput } from '@/types/rocket'

  const isOpen = defineModel<boolean>({ required: true })

  const emit = defineEmits<{
    submit: [rocket: NewRocketInput]
  }>()

  const form = ref<VForm | null>(null)
  const isSubmitting = ref(false)

  const emptyFields = () => ({
    name: '',
    imageUrl: '',
    description: '',
    costPerLaunch: '',
    country: '',
    firstFlight: '',
  })

  const fields = reactive(emptyFields())

  const rules = {
    required: (value: string) => !!value?.trim() || 'Rocket name is required.',
    url: (value: string) => !value?.trim() || isHttpUrl(value.trim()) || 'Enter a valid URL starting with http:// or https://.',
    cost: (value: string) => !value?.trim() || isNonNegativeNumber(value.trim()) || 'Launch cost must be a number of 0 or more.',
  }

  function isHttpUrl (value: string): boolean {
    try {
      const url = new URL(value)
      return url.protocol === 'http:' || url.protocol === 'https:'
    } catch {
      return false
    }
  }

  function isNonNegativeNumber (value: string): boolean {
    const parsed = Number(value)
    return Number.isFinite(parsed) && parsed >= 0
  }

  function toOptional (value: string): string | null {
    return value.trim() || null
  }

  watch(isOpen, open => {
    if (open) Object.assign(fields, emptyFields())
  })

  async function submit () {
    if (isSubmitting.value || !isOpen.value) return
    isSubmitting.value = true
    try {
      const result = await form.value?.validate()
      if (result?.valid) emitRocket()
    } finally {
      isSubmitting.value = false
    }
  }

  function emitRocket () {
    const cost = toOptional(fields.costPerLaunch)
    emit('submit', {
      name: fields.name.trim(),
      imageUrl: toOptional(fields.imageUrl),
      description: toOptional(fields.description),
      costPerLaunch: cost === null ? null : Number(cost),
      country: toOptional(fields.country),
      firstFlight: toOptional(fields.firstFlight),
    })
    isOpen.value = false
  }
</script>
