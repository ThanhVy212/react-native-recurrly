import {SplashScreen, Stack, usePathname} from "expo-router";
import "@/global.css";
import {useFonts} from "expo-font";
import {useEffect, useRef} from "react";
import { ClerkProvider, useAuth, useUser } from '@clerk/expo';
import { tokenCache } from '@clerk/expo/token-cache';
import { PostHogProvider } from 'posthog-react-native';
import { posthog } from '@/lib/posthog';

SplashScreen.preventAutoHideAsync();

const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!;

if (!publishableKey) {
  throw new Error('Add your Clerk Publishable key to the .env file');
}

function PostHogScreenTracking() {
  const pathname = usePathname();

  useEffect(() => {
    posthog.screen(pathname);
  }, [pathname]);

  return null;
}

function PostHogIdentity() {
  const { isSignedIn } = useAuth();
  const { isLoaded, user } = useUser();
  const identifiedUserId = useRef<string | null>(null);

  useEffect(() => {
    if (!isLoaded || !isSignedIn || !user || identifiedUserId.current === user.id) {
      return;
    }

    posthog.identify(user.id, {
      $set: {
        ...(user.primaryEmailAddress?.emailAddress
          ? { email: user.primaryEmailAddress.emailAddress }
          : {}),
        ...(user.fullName ? { name: user.fullName } : {}),
      },
    });
    identifiedUserId.current = user.id;
  }, [isLoaded, isSignedIn, user]);

  useEffect(() => {
    if (!isSignedIn) {
      identifiedUserId.current = null;
    }
  }, [isSignedIn]);

  return null;
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    'sans-regular': require("../assets/fonts/PlusJakartaSans-Regular.ttf"),
    'sans-bold': require("../assets/fonts/PlusJakartaSans-Bold.ttf"),
    'sans-medium': require("../assets/fonts/PlusJakartaSans-Medium.ttf"),
    'sans-semibold': require("../assets/fonts/PlusJakartaSans-SemiBold.ttf"),
    'sans-extrabold': require("../assets/fonts/PlusJakartaSans-ExtraBold.ttf"),
    'sans-light': require("../assets/fonts/PlusJakartaSans-Light.ttf")
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync().catch(() => {});
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) return null;

  return (
      <PostHogProvider client={posthog} autocapture={{ captureScreens: false, captureTouches: true }}>
        <ClerkProvider publishableKey={publishableKey} tokenCache={tokenCache}>
          <PostHogIdentity />
          <PostHogScreenTracking />
          <Stack screenOptions={{ headerShown: false }} />
        </ClerkProvider>
      </PostHogProvider>
  );
}
