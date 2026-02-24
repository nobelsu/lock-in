import { Colors } from "@/constants/Colors";
import { Text, useColorScheme, View } from "react-native";
import * as Progress from "react-native-progress";
import Tag from "./Tag";

interface DuelViewProps {
    name: string,
    stake: number,
    timeLimit: number,
    tags: string[],
    userTime: number,
    opponentTime: number,
}

export default function DuelView({name, stake, timeLimit, tags, userTime, opponentTime}: DuelViewProps) {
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
            <View style={{flexDirection: "row", marginBottom: 16,}}>
                <View style={{marginRight: 12, height: 42, width: 42, borderRadius: 25, backgroundColor: Colors[colorScheme ?? "light"].primary}}></View>
                <View style={{gap: 5, flex: 1,}}>
                    <Text style={{color: Colors[colorScheme ?? "light"].text, fontWeight: 600,}}>{name}</Text>
                    <Text style={{color: Colors[colorScheme ?? "light"].textMuted, fontWeight: 500 }}>{stake} stake</Text>
                </View>
                <View style={{alignItems: "flex-end", flex: 1, gap: 5,}}>
                    <Text style={{color: Colors[colorScheme ?? "light"].textMuted, fontWeight: 600, textAlign: "right", fontSize: 13}}>Time limit</Text>
                    <Text style={{color: Colors[colorScheme ?? "light"].text, fontWeight: 500, textAlign: "right", }}>{timeLimit} min</Text>
                </View>
            </View>
            <View style={{flexDirection: "row", gap: 8, marginBottom: 20,}}>
                {tags.map((tagId) => {return (<Tag tagId={tagId} key={tagId}/>)})}
            </View>
            <View style={{flexDirection: "row", marginBottom: 10,}}>
                <View style={{flex: 1,}}>
                    <Text style={{color: Colors[colorScheme ?? "light"].textMuted, fontWeight: 500,}}>You</Text>
                </View>
                <View style={{flex: 1, alignItems: "flex-end",}}>
                    <Text style={{color: Colors[colorScheme ?? "light"].primary, fontWeight: 500,}}>{userTime} min</Text>
                </View>
            </View>
            <View style={{width: "100%", marginBottom: 12,}}>
                <Progress.Bar 
                    progress={Math.min(userTime/timeLimit, 1)} 
                    unfilledColor={Colors[colorScheme ?? "light"].bgDark}
                    color={Colors[colorScheme ?? "light"].primary}
                    height={8}
                    borderWidth={0}
                    width={null}
                />
            </View>
            <View style={{flexDirection: "row", marginBottom: 10,}}>
                <View style={{flex: 1,}}>
                    <Text style={{color: Colors[colorScheme ?? "light"].textMuted, fontWeight: 500,}}>{name}</Text>
                </View>
                <View style={{flex: 1, alignItems: "flex-end",}}>
                    <Text style={{color: opponentTime/timeLimit <= 1 ? Colors[colorScheme ?? "light"].primary : Colors[colorScheme ?? "light"].negative, fontWeight: 500,}}>{opponentTime} min</Text>
                </View>
            </View>
            <View style={{width: "100%"}}>
                <Progress.Bar 
                    progress={Math.min(opponentTime/timeLimit, 1)} 
                    unfilledColor={Colors[colorScheme ?? "light"].bgDark}
                    color={opponentTime/timeLimit <= 1 ? Colors[colorScheme ?? "light"].primary : Colors[colorScheme ?? "light"].negative}
                    height={8}
                    borderWidth={0}
                    width={null}
                />
            </View>
        </View>
    )
}