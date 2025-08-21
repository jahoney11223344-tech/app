import React, { useContext } from 'react'
import { SafeAreaView, Text } from 'react-native'
import { Channel, MessageList, MessageInput } from 'stream-chat-expo'
import { Stack } from 'expo-router'
import { AppContext } from 'app/context/AppContext'

export default function ChannelScreen() {
  const { channel } = useContext(AppContext)

  if (!channel) {
    return (
      <SafeAreaView>
        <Text>Loading chat ...</Text>
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Stack.Screen options={{ title: 'Channel' }} />
      <Channel channel={channel}>
        <MessageList />
        <MessageInput />
      </Channel>
    </SafeAreaView>
  )
} 