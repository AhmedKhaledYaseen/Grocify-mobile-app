import { useAuth } from '@clerk/expo'
import { Redirect, Tabs } from 'expo-router'

import { FloatingTabBar } from '@/components/layout/FloatingTabBar'
import { GroceryProvider } from '@/contexts/GroceryContext'

export default function HomeLayout() {
  const { isSignedIn, isLoaded } = useAuth()

  if (!isLoaded) {
    return null
  }

  if (!isSignedIn) {
    return <Redirect href="/(auth)/sign-in" />
  }

  return (
    <GroceryProvider>
      <Tabs
        screenOptions={{
          headerShown: false,
        }}
        tabBar={(props) => <FloatingTabBar {...props} />}
      >
        <Tabs.Screen name="index" options={{ title: 'List' }} />
        <Tabs.Screen name="planner" options={{ title: 'Planner' }} />
        <Tabs.Screen name="insights" options={{ title: 'Insights' }} />
      </Tabs>
    </GroceryProvider>
  )
}
