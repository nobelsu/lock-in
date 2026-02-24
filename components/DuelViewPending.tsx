import { Colors } from "@/constants/Colors";
import { Text, useColorScheme, View } from "react-native";
import Tag from "./Tag";

interface DuelViewProps {
    name: string,
    stake: number,
    tags: string[],
}

export default function DuelViewPending({name, stake, tags, }: DuelViewProps) {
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
            <View style={{flexDirection: "row", marginBottom: 16, alignItems: "center",}}>
                <View style={{marginRight: 12, height: 42, width: 42, borderRadius: 25, backgroundColor: Colors[colorScheme ?? "light"].primary}}></View>
                <View style={{gap: 5, flex: 1,}}>
                    <Text style={{color: Colors[colorScheme ?? "light"].text, fontWeight: 600,}}>{name}</Text>
                    <Text style={{color: Colors[colorScheme ?? "light"].textMuted, fontWeight: 500 }}>{stake} stake</Text>
                </View>
                <View style={{alignItems: "flex-end", flex: 1, gap: 5,}}>
                    <Text style={{color: Colors[colorScheme ?? "light"].textMuted, fontWeight: 600, textAlign: "right", fontSize: 13}}>Awaiting response</Text>
                </View>
            </View>
            <View style={{flexDirection: "row", gap: 8, }}>
                {tags.map((tagId) => {return (<Tag key={tagId} tagId={tagId}/>)})}
            </View>
        </View>
    )
}