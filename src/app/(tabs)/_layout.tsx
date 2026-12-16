
import { Tabs } from 'expo-router';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        tabBarActiveTintColor: '#2563EB',
        tabBarInactiveTintColor: '#64748B',
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Accueil',
          tabBarLabel: 'Accueil',
        }}
      />

      <Tabs.Screen
        name="activites"
        options={{
          title: 'Activites',
          tabBarLabel: 'Activites',
        }}
      />

      <Tabs.Screen
        name="infos"
        options={{
          title: 'Informations',
          tabBarLabel: 'Infos',
        }}
      />
    </Tabs>
  );
}
