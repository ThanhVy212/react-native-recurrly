import "@/global.css";
import { Text } from "react-native";
import {Link} from "expo-router";
import {SafeAreaView} from "@/lib/utils";

export default function App() {
    return (
        <SafeAreaView className="flex-1 p-5 bg-background">
            <Text className="text-xl font-bold text-success">
                Welcome to Nativewind!
            </Text>
            <Link href="/onboarding" className="mt-4 rounded bg-primary text-white p-4">
                Go to Onboarding
            </Link>

            <Link href="/(auth)/sign-in" className="mt-4 rounded bg-primary text-white p-4">
                Go to Sign In
            </Link>

            <Link href={{
                pathname: "/subscriptions/[id]",
                params: {id: "claude"},
            }}>
                Claude Max Subscription
            </Link>
        </SafeAreaView>
    );
}