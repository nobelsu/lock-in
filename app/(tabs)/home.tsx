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
            id: "activity_0",
            amt: 5,
            person: "Sarah",
            reason: "Failed Instagram limit",
        },
        {
            id: "activity_1",
            amt: -5,
            person: "Mike",
            reason: "Failed TikTok limit",
        },
        {
            id: "activity_2",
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
                <View style={{width: "100%", backgroundColor: Colors[colorScheme ?? "light"].bg, borderRadius: 20, marginBottom: 20, padding: 24, borderWidth: 0.5, borderColor: Colors[colorScheme ?? "light"].border, flexDirection: "row",}}>
                    <View style={{flex: 1, justifyContent: "center", gap: 4,}}>
                        <Text style={{color: Colors[colorScheme ?? "light"].textMuted, fontWeight: 500, fontSize: 15,}}>Your tokens</Text>
                        <Text style={{color: Colors[colorScheme ?? "light"].text, fontWeight: 600, fontSize: 50,}}>{balance}</Text>
                    </View>
                    <View style={{flex: 1, justifyContent: "center", gap: 14, alignItems: "center"}}>
                        <TouchableOpacity style={{height: 54, width: "90%", backgroundColor: Colors[colorScheme ?? "light"].bgLight, borderRadius: 25, borderWidth: 0.5, borderColor: Colors[colorScheme ?? "light"].border, justifyContent: "center", alignItems: "center"}}>
                            <Text style={{color: Colors[colorScheme ?? "light"].text, fontWeight: 600, fontSize: 16,}}>History</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={{height: 54, width: "90%", backgroundColor: Colors[colorScheme ?? "light"].primary, borderRadius: 25, justifyContent: "center", alignItems: "center"}}>
                            <Text style={{color: Colors["light"].text, fontWeight: 600, fontSize: 16,}}>Cash Out</Text>
                        </TouchableOpacity>
                    </View>
                </View>
                {/* <View style={{height: 200, width: "100%", backgroundColor: Colors[colorScheme ?? "light"].bg, borderRadius: 20, marginBottom: 24, padding: 20,}}>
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
                </View> */}

                <View style={{ width: "100%", backgroundColor: Colors[colorScheme ?? "light"].bg, borderRadius: 20, padding: 24, justifyContent: "center", borderWidth: 0.5, borderColor: Colors[colorScheme ?? "light"].border, }}>
                    <View style={{width: "100%", gap: 18, marginBottom: 22,}}>
                        <View style={{width: "100%", justifyContent: "center", }}>
                            <Text style={{fontSize: 18, fontWeight: 600, color: Colors[colorScheme ?? "light"].text}}>This Month</Text>
                        </View>
                        <View style={{width: "100%", flexDirection: "row"}}>
                            <View style={{flex: 1, gap: 6, justifyContent: "center",}}>
                                <Text style={{color: Colors[colorScheme ?? "light"].textMuted, fontSize: 14 , fontWeight: 500, }}>Earned</Text>
                                <Text style={{color: Colors[colorScheme ?? "light"].positive, fontSize: 20, fontWeight: 600, }}>+$245</Text>
                            </View>
                            <View style={{flex: 1, gap: 6, justifyContent: "center",}}>
                                <Text style={{color: Colors[colorScheme ?? "light"].textMuted, fontSize: 14, fontWeight: 500, }}>Lost</Text>
                                <Text style={{color: Colors[colorScheme ?? "light"].negative, fontSize: 20, fontWeight: 600, }}>-$80</Text>
                            </View>
                            <View style={{flex: 1, gap: 6, justifyContent: "center",}}>
                                <Text style={{color: Colors[colorScheme ?? "light"].textMuted, fontSize: 14, fontWeight: 500, }}>Net</Text>
                                <Text style={{color: Colors[colorScheme ?? "light"].positive, fontSize: 20, fontWeight: 600, }}>+$165</Text>
                            </View>
                        </View>
                    </View>
                    <View style={{borderWidth: 0.4, width: "100%", borderColor: Colors[colorScheme ?? "light"].border, marginBottom: 20,}}></View>
                    <Text style={{color: Colors[colorScheme ?? "light"].textMuted, fontSize: 14, fontWeight: 500, marginBottom: 2,}}>Recent activity</Text>
                    {activityData.map((item) => { return (
                        <View key={item.id} style={{flexDirection: "row", height: 54, justifyContent: "center", marginTop: 16,}}> 
                            <View style={{flex: 3, gap: 5}}>
                                <Text style={{color: Colors[colorScheme ?? "light"].text, fontSize: 16, fontWeight: 500,}}>{item.amt > 0 ? "Earned from " : "Paid to "}{item.person}</Text>
                                <Text style={{color: Colors[colorScheme ?? "light"].textMuted}}>{item.reason}</Text>
                            </View>
                            <View style={{flex: 1, justifyContent: "center", height: "100%", alignItems: "flex-end"}}>
                                <Text style={{color: item.amt > 0 ? Colors[colorScheme ?? "light"].positive : Colors[colorScheme ?? "light"].negative, fontSize: 16, fontWeight: 500,}}>{item.amt > 0 ? "+" : "-"}${Math.abs(item.amt)}</Text>
                            </View>
                        </View>
                    )})}
                </View>

            </ScrollView>
        </SafeAreaView>
    )
}