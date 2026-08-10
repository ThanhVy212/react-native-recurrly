import PostHog from 'posthog-react-native'

const projectToken = process.env.EXPO_PUBLIC_POSTHOG_PROJECT_TOKEN
const host = process.env.EXPO_PUBLIC_POSTHOG_HOST
const isPostHogConfigured = Boolean(
  projectToken && projectToken !== 'phc_your_project_token_here' && host,
)

if (!isPostHogConfigured && __DEV__) {
  const missingVariable = !projectToken || projectToken === 'phc_your_project_token_here'
    ? 'EXPO_PUBLIC_POSTHOG_PROJECT_TOKEN'
    : 'EXPO_PUBLIC_POSTHOG_HOST'

  throw new Error(
    `${missingVariable} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missingVariable} is configured`,
  )
}

export const posthog = new PostHog(projectToken ?? 'posthog_unconfigured', {
  ...(host ? { host } : {}),
  disabled: !isPostHogConfigured,
  errorTracking: {
    autocapture: {
      uncaughtExceptions: true,
      unhandledRejections: true,
      console: false,
    },
  },
})
