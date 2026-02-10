import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/use-color-scheme.web";
import { useRouter } from "expo-router";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function HomePage() {
    const colorScheme = useColorScheme();

    const router = useRouter()

    const balance = 530;
    const gained = 245;
    const lost = 80;
    const activityData = [
        {
            id: 0,
            amt: 5,
            person: "Sarah",
            reason: "Failed Instagram limit",
        },
        {
            id: 1,
            amt: -5,
            person: "Mike",
            reason: "Failed TikTok limit",
        },
        {
            id: 2,
            amt: 5,
            person: "Mike",
            reason: "Failed Twitter limit",
        }
    ];

    return (
        <SafeAreaView style={{flex: 1, backgroundColor: Colors[colorScheme ?? "light"].bgDark}}>
            <View style={{width: "100%", paddingHorizontal: 24, marginTop: 20, marginBottom: 30, justifyContent: "center",}}>
                <Text style={{color: Colors[colorScheme ?? "light"].text, fontSize: 24, fontWeight: 800,}}>fok<Text style={{color: Colors[colorScheme ?? "light"].primary}}>u.</Text></Text>
                <View style={{backgroundColor: Colors[colorScheme ?? "light"].primary, position: "absolute", right: 24, height: 45, width: 45, borderRadius: 23, }}></View>
            </View> 
            <ScrollView style={{flex: 1, paddingHorizontal: 24,}}>
                <TouchableOpacity style={{height: 180, width: "100%", backgroundColor: Colors[colorScheme ?? "light"].primary, borderRadius: 20, marginBottom: 24, padding: 20,}}>
                    <View style={{flex: 1, justifyContent: "center", gap: 12,}}>
                        <Text style={{color: Colors["light"].text, fontWeight: 500, fontSize: 16,}}>Account Balance</Text>
                        <Text style={{color: Colors["light"].text, fontWeight: 600, fontSize: 38,}}>${balance}</Text>
                        <Text style={{color: Colors["light"].textMuted, fontWeight: 500, fontSize: 14,}}>Tap to withdraw</Text>
                    </View>
                </TouchableOpacity>
                <View style={{height: 200, width: "100%", backgroundColor: Colors[colorScheme ?? "light"].bg, borderRadius: 20, marginBottom: 24, padding: 20,}}>
                    <View style={{flex: 1, justifyContent: "center", gap: 16,}}>
                        <Text style={{color: Colors[colorScheme ?? "light"].text, fontWeight: 600, fontSize: 20,}}>Profit & Loss</Text>
                        <View style={{flexDirection: "row", width: "100%",}}>
                            <View style={{flex: 2,}}>
                                <Text style={{textAlign: "left", color: Colors[colorScheme ?? "light"].textMuted, fontSize: 16, fontWeight: 500,}}>
                                    Total Earned
                                </Text>
                            </View>
                            <View style={{flex: 1,}}>
                                <Text style={{textAlign: "right", color: Colors[colorScheme ?? "light"].positive, fontSize: 16, fontWeight: 600,}}>
                                    +${gained}
                                </Text>
                            </View>
                        </View>
                        <View style={{flexDirection: "row", width: "100%",}}>
                            <View style={{flex: 2,}}>
                                <Text style={{textAlign: "left", color: Colors[colorScheme ?? "light"].textMuted, fontSize: 16, fontWeight: 500,}}>
                                    Total Lost
                                </Text>
                            </View>
                            <View style={{flex: 1,}}>
                                <Text style={{textAlign: "right", color: Colors[colorScheme ?? "light"].negative, fontSize: 16, fontWeight: 600,}}>
                                    -${lost}
                                </Text>
                            </View>
                        </View>
                        <View style={{borderTopWidth: 0.4, width: "100%", borderColor: Colors[colorScheme ?? "light"].textMuted}}></View>
                        <View style={{flexDirection: "row", width: "100%",}}>
                            <View style={{flex: 2,}}>
                                <Text style={{textAlign: "left", color: Colors[colorScheme ?? "light"].text, fontSize: 16, fontWeight: 500,}}>
                                    Net P&L
                                </Text>
                            </View>
                            <View style={{flex: 1,}}>
                                <Text style={{textAlign: "right", fontSize: 16, fontWeight: 600, color: gained >= lost ? Colors[colorScheme ?? "light"].positive : Colors[colorScheme ?? "light"].negative}}>
                                    {(gained >= lost) ? "+" : "-"}${(gained >= lost) ? gained-lost : lost-gained}
                                </Text>
                            </View>
                        </View>
                    </View> 
                </View>

                <View style={{width: "100%", flexDirection: "row", gap: 16, marginBottom: 24,}}>
                    <TouchableOpacity 
                        onPress={(() => {router.navigate("/duels")})}
                        style={{flex: 1, aspectRatio: 2.4, borderRadius: 12, backgroundColor: Colors[colorScheme ?? "light"].primary, justifyContent: "center", alignItems: "center"}}>
                        <Text style={{color: Colors["light"].text, fontWeight: 500, fontSize: 16,}}>Duels</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                        onPress={(() => {router.navigate("/friends")})}
                        style={{flex: 1, aspectRatio: 2.4, borderRadius: 12, backgroundColor: Colors[colorScheme ?? "light"].bg, justifyContent: "center", alignItems: "center"}}>
                        <Text style={{color: Colors[colorScheme ?? "light"].text, fontWeight: 500, fontSize: 16,}}>Friends</Text>
                    </TouchableOpacity>
                </View>

                <View style={{height: 300, width: "100%", backgroundColor: Colors[colorScheme ?? "light"].bg, borderRadius: 20, padding: 20, justifyContent: "center",}}>
                    <Text style={{color: Colors[colorScheme ?? "light"].text, fontSize: 20, fontWeight: 600, marginBottom: 16,}}>Recent Activity</Text>
                    {activityData.map((item) => { return (
                        <View key={item.id} style={{flexDirection: "row", height: 54, justifyContent: "center", marginTop: 16,}}> 
                            <View style={{flex: 3, gap: 5}}>
                                <Text style={{color: Colors[colorScheme ?? "light"].text, fontSize: 16, fontWeight: 500,}}>{item.amt > 0 ? "Earned from " : "Paid to "}{item.person}</Text>
                                <Text style={{color: Colors[colorScheme ?? "light"].textMuted}}>{item.reason}</Text>
                            </View>
                            <View style={{flex: 1, justifyContent: "center", height: "100%", alignItems: "flex-end"}}>
                                <Text style={{color: item.amt > 0 ? Colors[colorScheme ?? "light"].positive : Colors[colorScheme ?? "light"].negative, fontSize: 18, fontWeight: 500,}}>{item.amt > 0 ? "+" : "-"}${Math.abs(item.amt)}</Text>
                            </View>
                        </View>
                    )})}
                </View>

            </ScrollView>
        </SafeAreaView>
    )
}