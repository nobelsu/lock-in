import DuelView from "@/components/DuelView";
import DuelViewPending from "@/components/DuelViewPending";
import { Colors } from "@/constants/Colors";
import { duels, duelsPending } from "@/constants/MockData";
import { useRouter } from "expo-router";
import { Text, TouchableOpacity, useColorScheme, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function DuelsPage() {
    const colorScheme = useColorScheme();
    const router = useRouter()

    return (
        <SafeAreaView style={{flex: 1, backgroundColor: Colors[colorScheme ?? "light"].bgDark, paddingHorizontal: 24}}>
            <TouchableOpacity onPress={() => {
                router.back();
            }}>
                <Text style={{color: Colors[colorScheme ?? "light"].textMuted, fontWeight: 600, fontSize: 16,}}>Back</Text>
            </TouchableOpacity>
            <View style={{width: "100%", marginTop: 20, justifyContent: "center",}}>
                <Text style={{color: Colors[colorScheme ?? "light"].text, fontSize: 24, fontWeight: 600,}}>Duels</Text>
                <View style={{backgroundColor: Colors[colorScheme ?? "light"].primary, position: "absolute", right: 24, height: 42, width: 42, borderRadius: 14 }}></View>
            </View> 
            <View style={{width: "100%", marginTop: 30}}>
                <Text style={{color: Colors[colorScheme ?? "light"].text, fontSize: 18, fontWeight: 500, marginBottom: 16,}}>Active</Text>
                {duels.map((data) => {return (<DuelView key={data.id} name={data.name} stake={data.stake} timeLimit={data.timeLimit} tags={data.tags} userTime={data.userTime} opponentTime={data.opponentTime}/>)})}
            </View>
            <View style={{width: "100%", marginTop: 10}}>
                <Text style={{color: Colors[colorScheme ?? "light"].text, fontSize: 18, fontWeight: 500, marginBottom: 16,}}>Pending</Text>
                {duelsPending.map((data) => {return (<DuelViewPending key={data.id} name={data.name} stake={data.stake} tags={data.tags}/>)})}
            </View>
        </SafeAreaView>
    )

}