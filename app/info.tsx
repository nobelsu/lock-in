import { Colors } from "@/constants/Colors";
import { useAuthActions } from "@convex-dev/auth/react";
import Feather from "@expo/vector-icons/Feather";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useGlobalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Keyboard, KeyboardAvoidingView, Platform, Pressable, Text, TextInput, TouchableWithoutFeedback, useColorScheme, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function InfoPage() {
    const colorScheme = useColorScheme();
    const router = useRouter();
    const { signIn, } = useAuthActions();

    const [errorMessage, setErrorMessage] = useState<string>("")
    const [name, setName] = useState<string>("");
    const [useBorderName, setUseBorderName] = useState<boolean>(false);
    const [tagLine, setTagLine] = useState<string>("");
    const [useBorderTagLine, setUseBorderTagLine] = useState<boolean>(false);

    const {email, password} = useGlobalSearchParams<{email: string, password: string}>()

    function validateName() {
        const value = (typeof name === 'string' ? name.trim() : '');

        if (!value) {
            setErrorMessage('Name is required.');
            return false
        }

        setErrorMessage(""); 
        return true
    }

    function validateTagLine() {
        const value = (typeof tagLine === 'string' ? tagLine.trim() : '');

        if (!value) {
            setErrorMessage('Tag is required.');
            return false
        }

        if (value.length < 3) {
            setErrorMessage('Tag must be at least 3 characters long.');
            return false
        }

        setErrorMessage(""); 
        return true
    }

    async function handleNext() {
        if (validateName() && validateTagLine()) {
            await signIn("password", { email, password, tagLine: tagLine, name: name, flow: "signUp", tokens: 500, friends: []});
            router.push({
                pathname: "/(tabs)/home",
                params: {
                    email: email,
                    password: password
                }
            })
        }
    }

    return (
        <TouchableWithoutFeedback onPress={() => {Keyboard.dismiss()}}>
            <KeyboardAvoidingView style={{flex: 1, backgroundColor: Colors[colorScheme ?? "light"].bgDark,}} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
                <SafeAreaView style={{flex: 1, paddingHorizontal: 24,}}>
                    <Pressable onPress={() => {
                        router.back();
                    }} style={{flexDirection: "row", alignItems: "center", alignSelf: "flex-start", gap: 8, marginBottom: 20,}}>
                        <Feather name="arrow-left" size={18} color={Colors[colorScheme ?? "light"].textMuted} />
                        <Text style={{color: Colors[colorScheme ?? "light"].textMuted, fontWeight: 600, fontSize: 16,}}>Back</Text>
                    </Pressable>
                    <View style={{width: "100%", gap: 10,}}>
                        <Text style={{fontSize: 24, color: Colors[colorScheme ?? "light"].text, fontWeight: 600,}}>Your information</Text>
                        <Text style={{fontSize: 16, color: Colors[colorScheme ?? "light"].textMuted, fontWeight: 500,}}>We'll need some additional information to get you started.</Text>
                    </View>
                    <View style={{width: "100%", gap: 20, marginTop: 24,}}>
                        <View style={{width: "100%", gap: 6,}}>
                            <Text style={{fontSize: 12, color: Colors[colorScheme ?? "light"].textMuted}}>Name</Text>
                            <View style={{height: 50, width: "100%", backgroundColor: Colors[colorScheme ?? "light"].bgLight, borderRadius: 18, justifyContent: "center", alignItems: "center", borderWidth: 1, borderColor: useBorderName ? Colors[colorScheme ?? "light"].primary : Colors[colorScheme ?? "light"].bg}}>
                                <TextInput style={{width: "90%", height: "90%", fontSize: 16, color: Colors[colorScheme ?? "light"].text}} onFocus={() => {setUseBorderName(true)}} onEndEditing={() => {setUseBorderName(false)}} value={name} onChangeText={setName} placeholder="Peter Johnson" placeholderTextColor={Colors[colorScheme ?? "light"].textMuted} />
                            </View>
                        </View>
                        <View style={{width: "100%", gap: 6}}>
                            <Text style={{fontSize: 12, color: Colors[colorScheme ?? "light"].textMuted}}>Tag</Text>
                            <View style={{height: 50, width: "100%", backgroundColor: Colors[colorScheme ?? "light"].bgLight, borderRadius: 18, justifyContent: "center", alignItems: "center", borderWidth: 1, borderColor: useBorderTagLine ? Colors[colorScheme ?? "light"].primary : Colors[colorScheme ?? "light"].bg, flexDirection: "row", gap: 4,}}>
                                <Text style={{fontSize: 16, color: (tagLine == "") ? Colors[colorScheme ?? "light"].textMuted : Colors[colorScheme ?? "light"].text}}>@</Text>
                                <TextInput style={{width: "84%", height: "90%", fontSize: 16, color: Colors[colorScheme ?? "light"].text}} onFocus={() => {setUseBorderTagLine(true)}} onEndEditing={() => {setUseBorderTagLine(false)}} value={tagLine} onChangeText={setTagLine} placeholder="pjohnson" placeholderTextColor={Colors[colorScheme ?? "light"].textMuted} autoCapitalize="none"/>
                            </View>
                        </View>
                        {errorMessage != "" && <View style={{flexDirection: "row", width: "100%", gap: 6, marginTop: 4, alignItems: "center"}}>
                            <MaterialIcons name="report-gmailerrorred" size={20} color={Colors[colorScheme ?? "light"].negative} />
                            <Text style={{color: Colors[colorScheme ?? "light"].negative}}>{errorMessage}</Text>
                        </View>}
                    </View>
                    <View style={{
                        position: "absolute", bottom: 50, left: 24, width: "100%",
                    }}>
                        <Pressable style={{height: 54, width: "100%", backgroundColor: Colors[colorScheme ?? "light"].primary, borderRadius: 18, justifyContent: "center", alignItems: "center",}} onPress={handleNext}>
                            <Text style={{color: Colors["light"].text, fontWeight: 600, fontSize: 16,}}>{"Register"}</Text>
                        </Pressable>
                    </View>
                </SafeAreaView>
            </KeyboardAvoidingView> 
        </TouchableWithoutFeedback>
    )
}