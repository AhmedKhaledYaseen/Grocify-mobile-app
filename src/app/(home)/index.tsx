import { useUser } from '@clerk/expo'
import { UserButton } from '@clerk/expo/native-components'
import { StyleSheet, Text, View } from 'react-native'

export default function HomeScreen() {
  const { user } = useUser()

  return (
    <View style={styles.container}>
      <UserButton />
      <Text style={styles.title}>Welcome!</Text>
      <Text>{user?.emailAddresses[0]?.emailAddress}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
})
