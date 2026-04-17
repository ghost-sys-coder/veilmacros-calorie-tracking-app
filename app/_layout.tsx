import { ThemeProvider } from '@/context/ThemeContext';
import { ClerkProvider } from "@clerk/expo";
import { Stack } from 'expo-router';


const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!;

if (!publishableKey) {
  throw new Error("Clerk publishable key is not defined. Please set the EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY environment variable.");
}

export default function RootLayout() {
  return (
    <ClerkProvider publishableKey={publishableKey}>
      <ThemeProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="(auth)" />
        </Stack>
      </ThemeProvider>
    </ClerkProvider>
  )
}
