import { View, Platform, Animated, Dimensions } from 'react-native';
import React, { FC, useRef } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Colors } from '../utils/Constants';
import { CalculatorIcon, NotificationIcon, PhotoIcon, TextIcon } from './TabIcons';
import Notification from '../screens/notification/Notification';
import PhotoScreen from '../screens/photo/PhotoScreen';
import TextScreen from '../screens/text/TextScreen';
import CalculatorScreen from '../screens/calculator/CalculatorScreen';

const Tab = createBottomTabNavigator();
const { width } = Dimensions.get('window');
const TAB_COUNT = 4;
const TAB_WIDTH = width / TAB_COUNT;

const MainNavigator: FC = () => {
  const tabOffsetValue = useRef(new Animated.Value(0)).current;

  return (
    <>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarHideOnKeyboard: true,
          tabBarActiveTintColor: Colors.active,
          tabBarInactiveTintColor: Colors.inactive,
          lazy: true,
          tabBarStyle: {
            paddingTop: Platform.OS === 'android' ? 0 : 10,
            position: 'relative',
            height:60
          },
        }}
      >
        <Tab.Screen
          name="Calculator"
          component={CalculatorScreen}
          options={{
            tabBarIcon: ({ focused, color, size }) => (
              <CalculatorIcon focused={focused} color={color} size={size} />
            ),
            tabBarLabel: 'Calculator',
          }}
          listeners={{
            tabPress: () => {
              Animated.spring(tabOffsetValue, {
                toValue: 0,
                useNativeDriver: true,
              }).start();
            },
          }}
        />
        <Tab.Screen
          name="Notification"
          component={Notification}
          options={{
            tabBarIcon: ({ focused, color, size }) => (
              <NotificationIcon focused={focused} color={color} size={size} />
            ),
            tabBarLabel: 'Notification',
          }}
          listeners={{
            tabPress: () => {
              Animated.spring(tabOffsetValue, {
                toValue: TAB_WIDTH,
                useNativeDriver: true,
              }).start();
            },
          }}
        />
        <Tab.Screen
          name="PhotoScreen"
          component={PhotoScreen}
          options={{
            tabBarIcon: ({ focused, color, size }) => (
              <PhotoIcon focused={focused} color={color} size={size} />
            ),
            tabBarLabel: 'Photos',
          }}
          listeners={{
            tabPress: () => {
              Animated.spring(tabOffsetValue, {
                toValue: TAB_WIDTH * 2,
                useNativeDriver: true,
              }).start();
            },
          }}
        />
        <Tab.Screen
          name="TextScreen"
          component={TextScreen}
          options={{
            tabBarIcon: ({ focused, color, size }) => (
              <TextIcon focused={focused} color={color} size={size} />
            ),
            tabBarLabel: 'Text',
          }}
          listeners={{
            tabPress: () => {
              Animated.spring(tabOffsetValue, {
                toValue: TAB_WIDTH * 3,
                useNativeDriver: true,
              }).start();
            },
          }}
        />
      </Tab.Navigator>


      <Animated.View
        style={{
          position: 'absolute',
          bottom: 60 - 4,
          left: TAB_WIDTH / 4, // center the half-width line
          width: TAB_WIDTH / 2, // half the tab width
          height: 3,
          backgroundColor: Colors.active,
          transform: [{ translateX: tabOffsetValue }],
          borderRadius: 2,
        }}
      />
    </>
  );
};

export default MainNavigator;
