import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/use-color-scheme.web";
import { useAuthActions } from "@convex-dev/auth/react";
import AntDesign from '@expo/vector-icons/AntDesign';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { ConvexError } from "convex/values";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Keyboard, KeyboardAvoidingView, Platform, Pressable, Text, TextInput, TouchableWithoutFeedback, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function LoginPage() {
    const colorScheme = useColorScheme();
    const router = useRouter();

    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [useBorderEmail, setUseBorderEmail] = useState<boolean>(false);
    const [useBorderPassword, setUseBorderPassword] = useState<boolean>(false);
    const [errorMessage, setErrorMessage] = useState<string>("");
    const [disable, setDisable] = useState<boolean>(false);
    const [secure, setSecure] = useState<boolean>(true);

    const { signIn, } = useAuthActions();
    const [step, setStep] = useState<"signUp" | "signIn">("signUp");

    function validateEmail() {
        const value = (typeof email === 'string' ? email.trim() : '');

        if (!value) {
            setErrorMessage('Email is required.');
            return false
        }

        const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRe.test(value)) {
            setErrorMessage('Please enter a valid email address.');
            return false
        }

        setErrorMessage(""); 
        return true
    }

    function validatePassword() {
        const value = (typeof password === 'string' ? password : '');

        if (!value) {
            setErrorMessage('Password is required.');
            return false
        }

        if (value.length < 8) {
            setErrorMessage('Password must be at least 8 characters long.');
            return false
        }

        const hasLower = /[a-z]/.test(value);
        const hasUpper = /[A-Z]/.test(value);
        const hasDigit = /[0-9]/.test(value);
        const hasSpecial = /[^A-Za-z0-9]/.test(value);

        if (!hasLower || !hasUpper || !hasDigit || !hasSpecial) {
            setErrorMessage('Password must include uppercase, lowercase, a number and a special character.');
            return false
        }

        if (value.length > 128) {
            setErrorMessage('Password is too long.');
            return false
        }

        setErrorMessage("");
        return true
    }

    async function handleNext() {
        setDisable(true);

        try {
            if (validateEmail() && validatePassword()) {
                if (step === "signIn") {
                    await signIn("password", { email, password, flow: step });
                    router.navigate("/(tabs)/home")
                } else if (step === "signUp") {
                    router.push({
                        pathname: "/info",
                        params: {
                            email: email,
                            password: password
                        }
                    })
                }
            }
        } catch (error) {
            setErrorMessage((error instanceof ConvexError) ? (error.data as { message: string }).message : "Unexpected error occurred")
        }
        setDisable(false);
    }

    function handleSwap() {
        setStep(step === "signIn" ? "signUp" : "signIn")
    }

    useEffect(() => {
        if (password == "") setSecure(true);
    }, [password])

    useEffect(() => {
        setErrorMessage("");
        setDisable(false);
    }, [])

    return(
        <TouchableWithoutFeedback onPress={() => {Keyboard.dismiss()}}>
            <KeyboardAvoidingView style={{flex: 1, backgroundColor: Colors[colorScheme ?? "light"].bgDark,}} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
                <SafeAreaView style={{flex: 1, alignItems: "center", justifyContent: "center"}}>
                    <View style={{alignItems: "center", width: "100%", height: 80, marginBottom: 20,}}>
                        <View style={{height: "100%", width: 80, backgroundColor: Colors[colorScheme ?? "light"].primary, borderRadius: 20,}}></View>
                    </View>
                    <View style={{alignItems: "center", width: "70%", gap: 14,}}>
                        <Text style={{fontSize: 28, color: Colors[colorScheme ?? "light"].text, fontWeight: 600,}}>{step === "signIn" ? "Sign In" : "Create Account"}</Text>
                        <Text style={{fontSize: 16, color: Colors[colorScheme ?? "light"].textMuted, fontWeight: 400, textAlign: "center", lineHeight: 24,}}>{step === "signIn" ? "Some subtitle here" : "Stay focused. Get paid for your accountability."}</Text>
                    </View>
                    <View style={{alignItems: "center", paddingHorizontal: 24, width: "100%", gap: 12, marginTop: 28,}}>
                        <View style={{height: 54, width: "100%", backgroundColor: Colors[colorScheme ?? "light"].bgLight, borderRadius: 18, justifyContent: "center", alignItems: "center", borderWidth: 1, borderColor: useBorderEmail ? Colors[colorScheme ?? "light"].primary : Colors[colorScheme ?? "light"].bg}}>
                            <TextInput style={{width: "90%", height: "90%", fontSize: 16, color: Colors[colorScheme ?? "light"].text}} onFocus={() => {setUseBorderEmail(true)}} onEndEditing={() => {setUseBorderEmail(false)}} value={email} onChangeText={setEmail} placeholder="Email" placeholderTextColor={Colors[colorScheme ?? "light"].textMuted} inputMode="email" autoCapitalize="none"/>
                        </View>
                        <View style={{height: 54, width: "100%", backgroundColor: Colors[colorScheme ?? "light"].bgLight, borderRadius: 18, justifyContent: "center", alignItems: "center", borderWidth: 1, borderColor: useBorderPassword ? Colors[colorScheme ?? "light"].primary : Colors[colorScheme ?? "light"].bg,}}>
                            <TextInput style={{width: "90%", height: "90%", fontSize: 16, color: Colors[colorScheme ?? "light"].text}} onFocus={() => {setUseBorderPassword(true)}} onEndEditing={() => {setUseBorderPassword(false)}} value={password} onChangeText={setPassword} placeholder="Password" placeholderTextColor={Colors[colorScheme ?? "light"].textMuted} secureTextEntry={secure}/>
                            {(password != "") && <Pressable style={{position: "absolute", right: 16}} onPress={() => {setSecure(!secure)}}>
                                <AntDesign name={secure ? "eye" : "eye-invisible"} size={18} color={Colors[colorScheme ?? "light"].textMuted} />
                            </Pressable>}
                        </View>
                        {errorMessage != "" && <View style={{flexDirection: "row", width: "100%", gap: 6, marginTop: 8, justifyContent: "center", alignItems: "center"}}>
                            <MaterialIcons name="report-gmailerrorred" size={20} color={Colors[colorScheme ?? "light"].negative} />
                            <Text style={{color: Colors[colorScheme ?? "light"].negative}}>{errorMessage}</Text>
                        </View>}
                        <Pressable disabled={disable} style={{height: 54, width: "60%", backgroundColor: Colors[colorScheme ?? "light"].primary, borderRadius: 18, justifyContent: "center", alignItems: "center", marginTop: 20, }} onPress={handleNext}>
                            <Text style={{color: Colors["light"].text, fontWeight: 600, fontSize: 16,}}>{step === "signIn" ? "Login" : "Continue"}</Text>
                        </Pressable>
                    </View>
                    <View style={{alignItems: "center", marginTop: 40,}}>
                        <Text style={{color: Colors[colorScheme ?? "light"].textMuted}}>{step === "signIn" ? "Don't have an account yet? " : "Already have an account? "}
                            <Text onPress={handleSwap} style={{color: Colors[colorScheme ?? "light"].primary, fontWeight: 600,}}>{step === "signIn" ? "Register" : "Log in"}</Text>
                        </Text>
                    </View>
                </SafeAreaView>
            </KeyboardAvoidingView> 
        </TouchableWithoutFeedback>
    )
}