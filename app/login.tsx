import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/use-color-scheme.web";
import { Link, useRouter } from "expo-router";
import { useState } from "react";
import { Keyboard, KeyboardAvoidingView, Platform, Text, TextInput, TouchableOpacity, TouchableWithoutFeedback, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function LoginPage() {
    const colorScheme = useColorScheme();
    const router = useRouter();

    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [useBorderEmail, setUseBorderEmail] = useState<boolean>(false);
    const [useBorderPassword, setUseBorderPassword] = useState<boolean>(false);

    function handleLogin() {
        router.navigate("/home")
    }

    return(
        <TouchableWithoutFeedback onPress={() => {Keyboard.dismiss()}}>
            <KeyboardAvoidingView style={{flex: 1, backgroundColor: Colors[colorScheme ?? "light"].bgDark,}} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
                <SafeAreaView style={{flex: 1, alignItems: "center", justifyContent: "center"}}>
                    <View style={{alignItems: "center", width: "100%", height: 80, marginBottom: 20,}}>
                        <View style={{height: "100%", width: 80, backgroundColor: Colors[colorScheme ?? "light"].primary, borderRadius: 20,}}></View>
                    </View>
                    <View style={{alignItems: "center", width: "70%", gap: 14,}}>
                        <Text style={{fontSize: 28, color: Colors[colorScheme ?? "light"].text, fontWeight: 600,}}>Sign In</Text>
                        <Text style={{fontSize: 16, color: Colors[colorScheme ?? "light"].textMuted, fontWeight: 400, textAlign: "center", lineHeight: 24,}}>Stay focused. Get paid for your accountability.</Text>
                    </View>
                    <View style={{alignItems: "center", paddingHorizontal: 24, width: "100%", gap: 12, marginTop: 28,}}>
                        <View style={{height: 54, width: "100%", backgroundColor: Colors[colorScheme ?? "light"].bgLight, borderRadius: 18, justifyContent: "center", alignItems: "center", borderWidth: 1, borderColor: useBorderEmail ? Colors[colorScheme ?? "light"].primary : Colors[colorScheme ?? "light"].bg}}>
                            <TextInput style={{width: "90%", height: "90%", fontSize: 16, color: Colors[colorScheme ?? "light"].text}} onFocus={() => {setUseBorderEmail(true)}} onEndEditing={() => {setUseBorderEmail(false)}} value={email} onChangeText={setEmail} placeholder="Email" placeholderTextColor={Colors[colorScheme ?? "light"].textMuted} inputMode="email" autoCapitalize="none"/>
                        </View>
                        <View style={{height: 54, width: "100%", backgroundColor: Colors[colorScheme ?? "light"].bgLight, borderRadius: 18, justifyContent: "center", alignItems: "center", borderWidth: 1, borderColor: useBorderPassword ? Colors[colorScheme ?? "light"].primary : Colors[colorScheme ?? "light"].bg}}>
                            <TextInput style={{width: "90%", height: "90%", fontSize: 16, color: Colors[colorScheme ?? "light"].text}} onFocus={() => {setUseBorderPassword(true)}} onEndEditing={() => {setUseBorderPassword(false)}} value={password} onChangeText={setPassword} placeholder="Password" placeholderTextColor={Colors[colorScheme ?? "light"].textMuted} secureTextEntry/>
                        </View>
                        <TouchableOpacity style={{height: 54, width: "60%", backgroundColor: Colors[colorScheme ?? "light"].primary, borderRadius: 18, justifyContent: "center", alignItems: "center", marginTop: 20, }} onPress={handleLogin}>
                            <Text style={{color: Colors["light"].text, fontWeight: 600, fontSize: 16,}}>Login</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={{alignItems: "center", marginTop: 40,}}>
                        <Text style={{color: Colors[colorScheme ?? "light"].textMuted}}>Don't have an account yet?{" "}
                            <Link href="/register" style={{color: Colors[colorScheme ?? "light"].primary, fontWeight: 600,}}>Register</Link>
                        </Text>
                    </View>
                </SafeAreaView>
            </KeyboardAvoidingView> 
        </TouchableWithoutFeedback>
        )
}