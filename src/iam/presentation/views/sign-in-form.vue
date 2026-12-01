<script setup>
  import useIamStore from "../../application/iam.store.js";
  import {computed, reactive, ref} from "vue";
  import {useI18n} from "vue-i18n";
  import {SignInCommand} from "../../domain/sign-in.command.js";
  import {useRouter} from "vue-router";
  import AuthCard from "../components/auth-card.vue";

  const {t} = useI18n();
  const router = useRouter();
  const store = useIamStore();
  store.error = '';
  const {signIn} = store;
  const form = reactive({
    username: '',
    password: ''
  });
  const touched = reactive({
    username: false,
    password: false
  });
  const submitted = ref(false);

  const showUsernameError = computed(() => (touched.username || submitted.value) && !form.username.trim());
  const showPasswordError = computed(() => (touched.password || submitted.value) && !form.password);

  /**
   * Performs the sign-in action by creating a SignInCommand
   * with the provided username and password, and then calling
   * the signIn method from the store. Navigation is handled
   * automatically upon successful sign-in.
   */
  function performSignIn() {
    submitted.value = true;
    if (store.signingIn || !form.username.trim() || !form.password) return;
    let signInCommand = new SignInCommand(form);
    signIn(signInCommand, router);
  }
</script>

<template>
  <AuthCard :title="t('iam.signIn.title')" :subtitle="t('iam.signIn.subtitle')">
    <form class="auth-form" :aria-busy="store.signingIn" novalidate @submit.prevent="performSignIn">
      <p v-if="store.error" role="alert" class="auth-server-error">
        <i class="pi pi-exclamation-circle" aria-hidden="true"></i>
        <span>{{ t(store.error) }}</span>
      </p>

      <div class="auth-field">
        <label for="username" class="auth-label">{{ t('iam.usernameLabel') }}</label>
        <pv-icon-field>
          <pv-input-icon class="pi pi-user" aria-hidden="true" />
          <pv-input-text
            id="username"
            v-model="form.username"
            required
            autocomplete="username"
            class="w-full"
            :aria-invalid="showUsernameError"
            :aria-describedby="showUsernameError ? 'username-required' : undefined"
            :class="{'p-invalid': showUsernameError}"
            @blur="touched.username = true"
          />
        </pv-icon-field>
        <small id="username-required" v-if="showUsernameError" class="auth-error-msg">{{ t('iam.usernameRequired') }}</small>
      </div>

      <div class="auth-field">
        <label for="password" class="auth-label">{{ t('iam.passwordLabel') }}</label>
        <pv-icon-field>
          <pv-input-icon class="pi pi-lock" aria-hidden="true" />
          <pv-input-text
            id="password"
            v-model="form.password"
            required
            type="password"
            autocomplete="current-password"
            class="w-full"
            :aria-invalid="showPasswordError"
            :aria-describedby="showPasswordError ? 'password-required' : undefined"
            :class="{'p-invalid': showPasswordError}"
            @blur="touched.password = true"
          />
        </pv-icon-field>
        <small id="password-required" v-if="showPasswordError" class="auth-error-msg">{{ t('iam.passwordRequired') }}</small>
      </div>

      <pv-button
        type="submit"
        class="btn-accent auth-submit-btn"
        :label="t('nav.signIn')"
        :loading="store.signingIn"
        :disabled="store.signingIn"
      />

      <div class="auth-switch">
        <router-link to="/iam/sign-up" class="auth-switch-link">{{ t('nav.signUp') }}</router-link>
      </div>
    </form>
  </AuthCard>
</template>
