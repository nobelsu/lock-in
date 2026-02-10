import { Colors } from "@/constants/Colors";
import { Text, useColorScheme, View } from "react-native";

interface TagProps {
    tagId: string,
}

export default function Tag({tagId} : TagProps) {
    const colorScheme = useColorScheme()

    return (
        <View 
            style={{
                paddingVertical: 8, 
                paddingHorizontal: 16, 
                justifyContent: "center", 
                alignItems: "center", 
                alignSelf: "flex-start", 
                backgroundColor: Colors[colorScheme ?? "light"].bgLight,
                borderRadius: 10,
            }}
        >
            <Text style={{color: Colors[colorScheme ?? "light"].text, fontWeight: 500, fontSize: 12,}}>{tagId}</Text>
        </View>
    )
}