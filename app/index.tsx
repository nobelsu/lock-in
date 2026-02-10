import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/use-color-scheme.web";
import { useRouter } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomePage() {
    const colorScheme = useColorScheme();
    const router = useRouter();

    return(
        <SafeAreaView style={{flex: 1, backgroundColor: Colors[colorScheme ?? "light"].bgDark, alignItems: "center", justifyContent: "center"}}>
            <View style={{alignItems: "center", paddingHorizontal: 24, width: "100%", gap: 12, marginTop: 28,}}>
                <TouchableOpacity style={{height: 54, width: "100%", backgroundColor: Colors[colorScheme ?? "light"].primary, borderRadius: 18, justifyContent: "center", alignItems: "center",}} onPress={() => {
                    router.navigate("/register");
                }}>
                    <Text style={{color: Colors[colorScheme ?? "light"].bgDark, fontWeight: 600, fontSize: 16,}}>Get started</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    )
}