import { ChatWrapper } from 'app/components/chat/chatWrapper'
import { YStack } from 'tamagui'
import { ChannelList } from 'stream-chat-expo'
import { ChannelSort } from 'stream-chat';
import { useRouter } from 'expo-router'
import { useAppContext } from 'app/context/AppContext'
import { useMemo } from 'react'
import { chatUserId, chatUserName } from 'constants/chatConfig'
import { useQuery } from '@tanstack/react-query';


export default function ChatScreen() {
  const router = useRouter()
  const { setChannel } = useAppContext()



  // Only show channels the user is a member of
  const filters = useMemo(() => ({
    members: { $in: [chatUserId] },
    type: 'messaging',
  }), [])
  const sort: ChannelSort = { last_updated: -1 }
  const options = { state: true, watch: true }
  console.log(filters)
  return (
    <ChatWrapper>
      <YStack flex={1}>
        <ChannelList
          filters={filters}
          sort={sort}
          options={options}
          onSelect={channel => {
            setChannel(channel)
            // router.push(`/channel/${channel.cid}`)
          }}
        />
      </YStack>
    </ChatWrapper>
  )
} 