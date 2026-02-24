import FriendView from "@/components/FriendView";
import { Colors } from "@/constants/Colors";
import { friends } from "@/constants/MockData";
import Entypo from "@expo/vector-icons/Entypo";
import { useRouter } from "expo-router";
import { ScrollView, Text, TouchableOpacity, useColorScheme, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function FriendsPage() {
    const colorScheme = useColorScheme();
    const router = useRouter()

    return (
        <SafeAreaView style={{flex: 1, backgroundColor: Colors[colorScheme ?? "light"].bgDark, }}>
            <View style={{width: "100%", marginTop: 20, justifyContent: "center", paddingHorizontal: 24}}>
                <Text style={{color: Colors[colorScheme ?? "light"].text, fontSize: 24, fontWeight: 600,}}>Friends</Text>
                <TouchableOpacity 
                    onPress={() => {
                        router.navigate("/addFriend")
                    }}
                    style={{backgroundColor: Colors[colorScheme ?? "light"].primary, position: "absolute", right: 24, paddingVertical: 12, paddingHorizontal: 16, borderRadius: 14, flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 6,}}>
                    <Entypo name="plus" size={20} color={Colors["light"].text} />
                    <Text style={{color: Colors["light"].text, fontWeight: 500, fontSize: 15,}}>Add friend</Text>
                </TouchableOpacity>
            </View> 
            <ScrollView style={{width: "100%", marginTop: 30, paddingHorizontal: 24}}>
                {friends.map((data) => {return (<FriendView key={data.tagLine} name={data.name} tagLine={data.tagLine}/>)})}
            </ScrollView>
        </SafeAreaView>
    )
}