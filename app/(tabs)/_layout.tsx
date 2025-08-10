import { Tabs } from 'expo-router';
import { GraduationCap, Car, User, MessageCircle, ChartBar as BarChart3, ToggleLeft, MapPin } from 'lucide-react-native';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useAuth } from '@/contexts/AuthContext';

const colors = {
  primary: '#ffde59',
  secondary: '#102847',
  white: '#ffffff',
  gray: '#f8f9fa',
  darkGray: '#6c757d'
};

function TabBarIcon({ icon: Icon, color, focused }: { icon: any, color: string, focused: boolean }) {
  return (
    <View style={[styles.tabIcon, focused && styles.tabIconFocused]}>
      <Icon size={24} color={color} strokeWidth={focused ? 2.5 : 2} />
    </View>
  );
}

function ModeToggle() {
  const { user, isDriverMode, switchToDriverMode, switchToInstructorMode } = useAuth();
  
  if (user?.role !== 'instructor' || !user?.isInstructorWithDriverAccess) {
    return null;
  }

  return (
    <TouchableOpacity 
      style={styles.modeToggle}
      onPress={isDriverMode ? switchToInstructorMode : switchToDriverMode}>
      <ToggleLeft size={20} color={colors.secondary} />
      <Text style={styles.modeToggleText}>
        {isDriverMode ? 'Modo Motorista' : 'Modo Instrutor'}
      </Text>
    </TouchableOpacity>
  );
}

export default function TabLayout() {
  const { user, isDriverMode } = useAuth();

  if (!user) {
    return null;
  }

  const getTabsForUser = () => {
    const commonTabs = [
      {
        name: 'chat',
        title: 'Chat',
        icon: MessageCircle,
        show: true,
      },
      {
        name: 'profile',
        title: 'Perfil',
        icon: User,
        show: true,
      }
    ];

    switch (user.role) {
      case 'student':
        return [
          {
            name: 'index',
            title: 'Autoescola',
            icon: GraduationCap,
            show: true,
          },
          {
            name: 'rides',
            title: 'Corridas',
            icon: Car,
            show: true,
          },
          ...commonTabs,
        ];

      case 'instructor':
        if (isDriverMode) {
          return [
            {
              name: 'rides',
              title: 'Corridas',
              icon: Car,
              show: true,
            },
            ...commonTabs,
          ];
        } else {
          return [
            {
              name: 'instructor-dashboard',
              title: 'Dashboard',
              icon: BarChart3,
              show: true,
            },
            ...commonTabs,
          ];
        }

      case 'driver':
        return [
          {
            name: 'rides',
            title: 'Corridas',
            icon: Car,
            show: true,
          },
          ...commonTabs,
        ];

      default:
        return commonTabs;
    }
  };

  const tabs = getTabsForUser();

  return (
    <>
      <ModeToggle />
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: styles.tabBar,
          tabBarActiveTintColor: colors.secondary,
          tabBarInactiveTintColor: colors.darkGray,
          tabBarLabelStyle: styles.tabLabel,
        }}>
        {tabs.map((tab) => (
          <Tabs.Screen
            key={tab.name}
            name={tab.name}
            options={{
              title: tab.title,
              tabBarIcon: ({ color, focused }) => (
                <TabBarIcon icon={tab.icon} color={color} focused={focused} />
              ),
              href: tab.show ? undefined : null,
            }}
          />
        ))}
      </Tabs>
    </>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
    height: 80,
    paddingBottom: 20,
    paddingTop: 10,
  },
  tabIcon: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 32,
    width: 32,
  },
  tabIconFocused: {
    backgroundColor: colors.primary,
    borderRadius: 8,
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
  },
  modeToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  modeToggleText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.secondary,
    marginLeft: 8,
  },
});