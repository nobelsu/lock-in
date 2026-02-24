
import FriendTouchable from "@/components/FriendTouchable";
import { Colors } from "@/constants/Colors";
import { friends } from "@/constants/MockData";
import Feather from '@expo/vector-icons/Feather';
import { useRouter } from "expo-router";
import { useState } from "react";
import { ScrollView, Text, TouchableOpacity, useColorScheme, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function CreateDuelPage() {
    const colorScheme = useColorScheme();
    const router = useRouter()

    const [selected, setSelected] = useState<string>("");

    return (
        <SafeAreaView style={{flex: 1, backgroundColor: Colors[colorScheme ?? "light"].bgDark, paddingHorizontal: 24,}}>
            <TouchableOpacity onPress={() => {
                router.back();
            }} style={{flexDirection: "row", alignItems: "center", alignSelf: "flex-start", gap: 8,}}>
                <Feather name="arrow-left" size={18} color={Colors[colorScheme ?? "light"].textMuted} />
                <Text style={{color: Colors[colorScheme ?? "light"].textMuted, fontWeight: 600, fontSize: 16,}}>Back</Text>
            </TouchableOpacity>
            <View style={{width: "100%", marginTop: 20, justifyContent: "center", gap: 10,}}>
                <Text style={{color: Colors[colorScheme ?? "light"].text, fontSize: 24, fontWeight: 600,}}>Create Duel</Text>
                <Text style={{color: Colors[colorScheme ?? "light"].textMuted, fontSize: 16, fontWeight: 500,}}>Challenge a friend to stay focused together</Text>
            </View> 
            <View style={{maxHeight: 500, width: "100%",}}>
                <Text style={{color: Colors[colorScheme ?? "light"].text, fontSize: 18, fontWeight: 500, marginTop: 30,}}>Select Friend</Text>
                <ScrollView style={{width: "100%", marginTop: 16, }}>
                    {friends.map((data) => {return (<FriendTouchable key={data.tagLine} name={data.name} tagLine={data.tagLine}/>)})}
                </ScrollView>
            </View>
            <View style={{width: "100%", marginTop: 0,}}>
                <Text style={{color: Colors[colorScheme ?? "light"].text, fontSize: 18, fontWeight: 500, marginTop: 20,}}>Stake Amount</Text>
            </View>
        </SafeAreaView>
    )

}