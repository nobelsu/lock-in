import { Colors } from "@/constants/Colors";
import { useAuthActions } from "@convex-dev/auth/react";
import Entypo from "@expo/vector-icons/Entypo";
import { useRouter } from "expo-router";
import { Text, TouchableOpacity, useColorScheme, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SettingsPage() {
    const colorScheme = useColorScheme();
    const router = useRouter()

    const { signOut } = useAuthActions();

    return (
        <SafeAreaView style={{flex: 1, backgroundColor: Colors[colorScheme ?? "light"].bgDark, }}>
            <View style={{width: "100%", marginTop: 20, justifyContent: "center", paddingHorizontal: 24}}>
                <Text style={{color: Colors[colorScheme ?? "light"].text, fontSize: 24, fontWeight: 600,}}>Settings</Text>
                <TouchableOpacity 
                    onPress={async () => {
                        await signOut();
                        router.navigate("/auth")
                    }}
                    style={{backgroundColor: Colors[colorScheme ?? "light"].primary, position: "absolute", right: 24, paddingVertical: 12, paddingHorizontal: 16, borderRadius: 14, flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 6,}}>
                    <Entypo name="cross" size={20} color={Colors["light"].text} />
                    <Text style={{color: Colors["light"].text, fontWeight: 500, fontSize: 15,}}>Sign out</Text>
                </TouchableOpacity>
            </View> 
        </SafeAreaView>
    )
}