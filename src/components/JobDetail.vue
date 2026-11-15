<template>
    <div class="two">
        <div class="stack">
            <p class="label">{{ job.dates }}</p>
            <h3 class="big">{{ job.company }}</h3>
            <p>{{ job.title }}</p>
        </div>
        <div class="stack">
            <p v-if="job.summary" class="measure">{{ job.summary }}</p>
            <ul v-if="job.roles" class="roles">
                <li v-for="role in job.roles" :key="role.title">
                    <p>
                        <b>{{ role.title }}</b> · <span class="label">{{ role.dates }}</span>
                    </p>
                    <p class="measure">{{ role.summary }}</p>
                </li>
            </ul>
        </div>
    </div>
</template>

<script setup>
defineProps({ job: { type: Object, required: true } })
</script>

<style scoped>
.roles {
    display: grid;
    gap: 1rem;
}

.roles li {
    padding-left: 1rem;
    border-left: 3px solid currentColor;
}
</style>
