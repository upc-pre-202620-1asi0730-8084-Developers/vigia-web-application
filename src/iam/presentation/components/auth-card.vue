<script setup>
import { useI18n } from 'vue-i18n';

defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, required: true }
});

const { t } = useI18n();
</script>

<template>
  <section class="auth-card" :aria-label="title">
    <div class="auth-card-brand">
      <div class="auth-brand-row">
        <span class="auth-brand-title">{{ t('brand.name') }}</span>
        <span class="auth-brand-accent" aria-hidden="true"></span>
      </div>
      <span class="auth-brand-tagline">{{ t('brand.menuTagline') }}</span>
    </div>

    <div class="auth-card-body">
      <h1 class="auth-title">{{ title }}</h1>
      <p class="auth-subtitle">{{ subtitle }}</p>
      <slot />
    </div>
  </section>
</template>

<style scoped>
.auth-card {
  width: 100%;
  max-width: 440px;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 12px 28px -8px rgba(15, 23, 42, 0.1), 0 4px 10px -6px rgba(15, 23, 42, 0.05);
}

.auth-card-brand {
  background-color: #0B192C;
  padding: 22px 28px 18px 28px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.auth-brand-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.auth-brand-title {
  font-size: 24px;
  font-weight: 800;
  color: #FFFFFF;
  letter-spacing: -0.5px;
  line-height: 1.1;
}

.auth-brand-accent {
  width: 24px;
  height: 4px;
  border-radius: 2px;
  background-color: #FFB800;
}

.auth-brand-tagline {
  display: block;
  margin-top: 6px;
  font-size: 11px;
  font-weight: 600;
  color: #94A3B8;
  letter-spacing: 0.9px;
  text-transform: uppercase;
}

.auth-card-body {
  padding: 28px;
}

.auth-title {
  font-size: 24px;
  font-weight: 700;
  color: var(--color-primary);
  margin: 0 0 6px 0;
}

.auth-subtitle {
  font-size: 14px;
  color: var(--color-text-secondary);
  margin: 0 0 24px 0;
  line-height: 1.45;
}

.auth-card-body :deep(.auth-form) {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.auth-card-body :deep(.auth-field) {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.auth-card-body :deep(.auth-label) {
  font-size: 13px;
  font-weight: 600;
  color: var(--color-text-main);
}

.auth-card-body :deep(.auth-error-msg) {
  display: block;
  font-size: 12px;
  color: var(--color-error);
  margin-top: 2px;
}

.auth-card-body :deep(.auth-server-error) {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  padding: 10px 12px;
  border-radius: 8px;
  background-color: #FEF2F2;
  border: 1px solid #FECACA;
  color: #B91C1C;
  font-size: 13px;
  font-weight: 500;
}

.auth-card-body :deep(.auth-submit-btn) {
  margin-top: 4px;
  width: 100%;
  justify-content: center;
}

.auth-card-body :deep(.auth-switch) {
  margin-top: 4px;
  padding-top: 16px;
  border-top: 1px solid #F1F5F9;
  text-align: center;
}

.auth-card-body :deep(.auth-switch-link) {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-primary);
  text-decoration: none;
  transition: color var(--transition-default);
}

.auth-card-body :deep(.auth-switch-link:hover) {
  color: #1D4ED8;
  text-decoration: underline;
}
</style>
