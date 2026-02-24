import DuelView from "@/components/DuelView";
import DuelViewPending from "@/components/DuelViewPending";
import { Colors } from "@/constants/Colors";
import { duels, duelsPending } from "@/constants/MockData";
import Entypo from '@expo/vector-icons/Entypo';
import { useRouter } from "expo-router";
import { ScrollView, Text, TouchableOpacity, useColorScheme, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function DuelsPage() {
    const colorScheme = useColorScheme();
    const router = useRouter()

    return (
        <SafeAreaView style={{flex: 1, backgroundColor: Colors[colorScheme ?? "light"].bgDark, }}>
            <View style={{width: "100%", marginTop: 20, justifyContent: "center", paddingHorizontal: 24}}>
                <Text style={{color: Colors[colorScheme ?? "light"].text, fontSize: 24, fontWeight: 600,}}>Duels</Text>
                <TouchableOpacity 
                    onPress={() => {
                        router.navigate("/createDuel")
                    }}
                    style={{backgroundColor: Colors[colorScheme ?? "light"].primary, position: "absolute", right: 24, paddingVertical: 12, paddingHorizontal: 16, borderRadius: 14, flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 6,}}>
                    <Entypo name="plus" size={20} color={Colors["light"].text} />
                    <Text style={{color: Colors["light"].text, fontWeight: 500, fontSize: 15,}}>Create duel</Text>
                </TouchableOpacity>
            </View> 
            <ScrollView style={{width: "100%", marginTop: 30, paddingHorizontal: 24,}}>
                <View style={{width: "100%", marginBottom: 10,}}>
                    <Text style={{color: Colors[colorScheme ?? "light"].text, fontSize: 18, fontWeight: 500, marginBottom: 16,}}>Active</Text>
                    {duels.map((data) => {return (<DuelView key={data.id} name={data.name} stake={data.stake} timeLimit={data.timeLimit} tags={data.tags} userTime={data.userTime} opponentTime={data.opponentTime}/>)})}
                </View>
                <View style={{width: "100%"}}>
                    <Text style={{color: Colors[colorScheme ?? "light"].text, fontSize: 18, fontWeight: 500, marginBottom: 16,}}>Pending</Text>
                    {duelsPending.map((data) => {return (<DuelViewPending key={data.id} name={data.name} stake={data.stake} tags={data.tags}/>)})}
                </View>
            </ScrollView>
        </SafeAreaView>
    )

}