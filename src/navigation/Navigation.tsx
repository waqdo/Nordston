
import React, {FC} from 'react'
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack'

import { navigationRef } from './NavigationUtil';
import MainNavigator from './MainNavigator';
import AuthScreen from '../screens/auth/AuthScreen';

const Stack = createNativeStackNavigator()

const Navigation: FC = () => {
    return (
        <NavigationContainer ref={navigationRef}>
            <Stack.Navigator screenOptions={{
                headerShown: false
            }}
                initialRouteName='Auth'
            >
                <Stack.Screen name='Auth' component={AuthScreen} />
                <Stack.Screen name='MainNavigator' component={MainNavigator} />
            </Stack.Navigator>
        </NavigationContainer>
    )
}

export default Navigation