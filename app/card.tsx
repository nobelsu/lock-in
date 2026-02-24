import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/use-color-scheme.web";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Keyboard, KeyboardAvoidingView, Platform, Text, TextInput, TouchableOpacity, TouchableWithoutFeedback, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function CardPage() {
    const colorScheme = useColorScheme();
    const router = useRouter();

    const [expiryDate, setExpiryDate] = useState<string>("");
    const [cvv, setCvv] = useState<string>("");
    const [cardNumber, setCardNumber] = useState<string>("");
    const [useBorderExpiryDate, setUseBorderExpiryDate] = useState<boolean>(false);
    const [useBorderCardNumber, setUseBorderCardNumber] = useState<boolean>(false);
    const [useBorderCvv, setUseBorderCvv] = useState<boolean>(false);

    function handleCard() {
        router.navigate("/(tabs)/home")
    }

    return(
    <TouchableWithoutFeedback onPress={() => {Keyboard.dismiss()}}>
        <KeyboardAvoidingView style={{flex: 1, backgroundColor: Colors[colorScheme ?? "light"].bgDark}} behavior={Platform.OS === 'ios' ? 'padding' : 'height'} >
            <SafeAreaView style={{flex: 1, paddingHorizontal: 24,}}>
                <TouchableOpacity onPress={() => {
                    router.back();
                }}>
                    <Text style={{color: Colors[colorScheme ?? "light"].textMuted, fontWeight: 600, fontSize: 16,}}>Back</Text>
                </TouchableOpacity>
                <View style={{width: "100%", gap: 10, marginTop: 20,}}>
                    <Text style={{color: Colors[colorScheme ?? "light"].text, fontSize: 24, fontWeight: 600,}}>
                        Add Payment Method
                    </Text> 
                    <Text style={{color: Colors[colorScheme ?? "light"].textMuted, fontSize: 14, lineHeight: 22, fontWeight: 400,}}>
                        Link your payment method for accountability stakes
                    </Text>
                </View>
                {(!useBorderCardNumber && !useBorderExpiryDate && !useBorderCvv) && <View style={{height: 220, width: "100%", backgroundColor: Colors[colorScheme ?? "light"].primary, borderRadius: 16, marginTop: 24, flexDirection: "row"}}>
                    <Text style={{position: "absolute", right: 30, top: 30, color: Colors["light"].text, fontWeight: 500,}}>VISA</Text>
                    <View style={{position: "absolute", right: 30, bottom: 40,}}>
                        <Text style={{color: Colors["light"].textMuted, fontWeight: 500, fontSize: 12   ,}}>CVV</Text>
                        <Text style={{color: Colors["light"].text, fontSize: 30, lineHeight: 18,}}>...</Text>
                    </View>
                    <Text style={{color: Colors["light"].text, fontWeight: 500, fontSize: 18, position: "absolute", left: 30, bottom: 90,}}>{cardNumber ? cardNumber : "**********"}</Text>
                    <View style={{position: "absolute", left: 30, bottom: 40,}}>
                        <Text style={{color: Colors["light"].textMuted, fontWeight: 500, fontSize: 12,}}>EXPIRES</Text>
                        <Text style={{color: Colors["light"].text, fontSize: 14, fontWeight: 600,}}>{expiryDate ? expiryDate : "****"}</Text>
                    </View>
                </View>}
                <View style={{width: "100%", gap: 15, marginTop: 24,}}>
                    <View style={{width: "100%", gap: 10,}}>
                        <Text style={{color: Colors[colorScheme ?? "light"].text, fontSize: 16, fontWeight: 600,}}>Card Number</Text>
                        <View style={{height: 54, width: "100%", backgroundColor: Colors[colorScheme ?? "light"].bgLight, borderRadius: 18, justifyContent: "center", alignItems: "center", borderWidth: 1, borderColor: useBorderCardNumber ? Colors[colorScheme ?? "light"].primary : Colors[colorScheme ?? "light"].bg}}>
                            <TextInput style={{width: "90%", height: "90%", fontSize: 16, color: Colors[colorScheme ?? "light"].text}} onFocus={() => {setUseBorderCardNumber(true)}} onEndEditing={() => {setUseBorderCardNumber(false)}} value={cardNumber} onChangeText={setCardNumber} placeholder="Card Number" placeholderTextColor={Colors[colorScheme ?? "light"].textMuted}/>
                        </View>
                    </View>
                    <View style={{flexDirection: "row", width: "100%", gap: 12,}}>
                        <View style={{flex: 1,}}>
                            <View style={{width: "100%", gap: 10,}}>
                                <Text style={{color: Colors[colorScheme ?? "light"].text, fontSize: 16, fontWeight: 600,}}>Expiry Date</Text>
                                <View style={{height: 54, width: "100%", backgroundColor: Colors[colorScheme ?? "light"].bgLight, borderRadius: 18, justifyContent: "center", alignItems: "center", borderWidth: 1, borderColor: useBorderExpiryDate ? Colors[colorScheme ?? "light"].primary : Colors[colorScheme ?? "light"].bg}}>
                                    <TextInput style={{width: "80%", height: "90%", fontSize: 16, color: Colors[colorScheme ?? "light"].text}} onFocus={() => {setUseBorderExpiryDate(true)}} onEndEditing={() => {setUseBorderExpiryDate(false)}} value={expiryDate} onChangeText={setExpiryDate} placeholder="DD/MM" placeholderTextColor={Colors[colorScheme ?? "light"].textMuted}/>
                                </View>
                            </View>
                        </View>
                        <View style={{flex: 1,}}>
                            <View style={{width: "100%", gap: 10,}}>
                                <Text style={{color: Colors[colorScheme ?? "light"].text, fontSize: 16, fontWeight: 600,}}>CVV</Text>
                                <View style={{height: 54, width: "100%", backgroundColor: Colors[colorScheme ?? "light"].bgLight, borderRadius: 18, justifyContent: "center", alignItems: "center", borderWidth: 1, borderColor: useBorderCvv ? Colors[colorScheme ?? "light"].primary : Colors[colorScheme ?? "light"].bg}}>
                                    <TextInput style={{width: "80%", height: "90%", fontSize: 16, color: Colors[colorScheme ?? "light"].text}} onFocus={() => {setUseBorderCvv(true)}} onEndEditing={() => {setUseBorderCvv(false)}} value={cvv} onChangeText={setCvv} placeholder="CVV" placeholderTextColor={Colors[colorScheme ?? "light"].textMuted} secureTextEntry/>
                                </View>
                            </View>
                        </View>
                    </View>
                </View>
                <TouchableOpacity style={{width: "100%", height: 54, marginTop: 30, backgroundColor: Colors[colorScheme ?? "light"].primary, borderRadius: 18, justifyContent: "center", alignItems: "center",}} onPress={handleCard}>
                    <Text style={{color: Colors["light"].text, fontWeight: 600, fontSize: 16,}}>Continue</Text>
                </TouchableOpacity>
                <View style={{width: "100%", marginTop: 30, justifyContent: "center", alignItems: "center",}}>
                    <Text style={{color: Colors[colorScheme ?? "light"].textMuted, fontSize: 10,}}>Your payment information is stored securely with Stripe.</Text>
                </View>
            </SafeAreaView>
        </KeyboardAvoidingView> 
    </TouchableWithoutFeedback>
    )
}