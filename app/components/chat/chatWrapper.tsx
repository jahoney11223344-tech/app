import { getChatToken } from "app/services/chatApi";
import { chatApiKey, chatUserId, chatUserName, chatUserToken } from "constants/chatConfig";
import React, { useEffect, useState } from "react";
import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useCreateChatClient } from "stream-chat-expo";
import { OverlayProvider, Chat } from 'stream-chat-expo';


const user = {
    id: chatUserId,
    name: chatUserName,
};

export const ChatWrapper = ({ children }) => {
    console.log("chatUserId", chatUserId)
    console.log("chatUserName", chatUserName)
    const [token, setToken] = useState<string | null>(null);

    useEffect(() => {
        getChatToken(chatUserId, chatUserName).then(setToken);
    }, [chatUserId, chatUserName])

    const chatClient = useCreateChatClient({
        apiKey: chatApiKey,
        userData: user,
        tokenOrProvider: token,
    });

    if (!chatClient) {
        return (
            <SafeAreaView>
                <Text>Loading chat ...</Text>
            </SafeAreaView>
        );
    }

    return (
      <OverlayProvider>
        <Chat client={chatClient}>{children}</Chat>
      </OverlayProvider>
    );
};