/**
 * Task 2 — Bottom Tab Navigation with four screens.
 * Filled icon + red tint when active, outline icon + grey tint when inactive.
 *
 * @format
 */

import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Ionicons from 'react-native-vector-icons/Ionicons';
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';
import AboutScreen from '../screens/AboutScreen';
import { colors } from '../theme/colors';
import type { MainTabParamList, RootStackParamList } from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();

type Props = NativeStackScreenProps<RootStackParamList, 'Main'>;

const ICONS: Record<keyof MainTabParamList, { active: string; inactive: string }> = {
  Home: { active: 'home', inactive: 'home-outline' },
  Profile: { active: 'person', inactive: 'person-outline' },
  Settings: { active: 'settings', inactive: 'settings-outline' },
  About: { active: 'information-circle', inactive: 'information-circle-outline' },
};

function renderTabIcon(
  routeName: keyof MainTabParamList,
  focused: boolean,
  color: string,
) {
  // Custom icon size: 24. Colour comes from active/inactive tint.
  return (
    <Ionicons
      name={focused ? ICONS[routeName].active : ICONS[routeName].inactive}
      size={24}
      color={color}
    />
  );
}

export default function MainTabNavigator({ route }: Props) {
  const userParams = route.params;

  return (
    <Tab.Navigator
      screenOptions={({ route: tabRoute }) => ({
        headerShown: true,
        headerTitleAlign: 'center',
        headerTintColor: colors.primary,
        headerTitleStyle: { fontWeight: '700', color: colors.text },
        headerStyle: { backgroundColor: colors.background },
        headerShadowVisible: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.tabInactive,
        tabBarStyle: {
          backgroundColor: colors.tabBackground,
          borderTopColor: colors.border,
          // Tall enough for icon AND label; labels were clipped before.
          height: 78,
          paddingTop: 8,
          paddingBottom: 12,
        },
        tabBarLabelStyle: { fontSize: 12, fontWeight: '600', marginTop: 2 },
        tabBarIcon: ({ focused, color }) =>
          renderTabIcon(tabRoute.name, focused, color),
      })}>
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        initialParams={userParams}
        options={{ title: 'Home', tabBarLabel: 'Home' }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        initialParams={userParams}
        options={{ title: 'Profile', tabBarLabel: 'Profile' }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ title: 'Settings', tabBarLabel: 'Settings' }}
      />
      <Tab.Screen
        name="About"
        component={AboutScreen}
        options={{ title: 'About', tabBarLabel: 'About' }}
      />
    </Tab.Navigator>
  );
}
