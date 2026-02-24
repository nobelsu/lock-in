import { Colors } from "@/constants/Colors";
import { Text, useColorScheme, View } from "react-native";

interface FriendViewProps {
    name: string,
    tagLine: string,
}

export default function FriendView({name, tagLine}: FriendViewProps) {
    const colorScheme = useColorScheme()

    return (
        <View style={{
            backgroundColor: Colors[colorScheme ?? "light"].bg, 
            marginBottom: 14,
            borderRadius: 20,
            padding: 20,
            borderWidth: 0.4,
            borderColor: Colors[colorScheme ?? "light"].border
        }}>
            <View style={{flexDirection: "row", }}>
                <View style={{marginRight: 12, height: 42, width: 42, borderRadius: 25, backgroundColor: Colors[colorScheme ?? "light"].primary}}></View>
                <View style={{gap: 5, flex: 1,}}>
                    <Text style={{color: Colors[colorScheme ?? "light"].text, fontWeight: 600,}}>{name}</Text>
                    <Text style={{color: Colors[colorScheme ?? "light"].textMuted, fontWeight: 500 }}>@{tagLine}</Text>
                </View>
            </View>
        </View>
    )
}