import { StatusBar, Text } from 'react-native'
import React from 'react'
import notifee, { AndroidStyle } from '@notifee/react-native';
import Animated, { useSharedValue, withTiming } from 'react-native-reanimated';
import RipButton from '../../components/RipplEffectButton';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './styles';

const Notification = () => {
  const rippleScale = useSharedValue(0.01); // start nearly invisible
  const rippleOpacity = useSharedValue(0);

  const onDisplayNotification = async () => {
    // Request permissions (required for iOS)
    await notifee.requestPermission()

    // Create a channel (required for Android)
    const channelId = await notifee.createChannel({
      id: 'default',
      name: 'Default Channel',
    });

    // Display a notification
    await notifee.displayNotification({
      title: 'Pak Wheels Cars',
      body: 'Latest car listings available now!',
      android: {
        channelId,
        smallIcon: 'ic_small_icon', // optional, defaults to 'ic_launcher'.
        // pressAction is needed if you want the notification to open the app when pressed
        pressAction: {
          id: 'default',
        },
        style: { type: AndroidStyle.BIGPICTURE, 
          picture: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTG0XLV3HnxTMwyc8yjLZDvoFt7p0evMY9Fzg&s' },
      },
    });
  };

  const handlePress = () => {
    rippleScale.value = 0.01;
    rippleOpacity.value = 0.7;
    rippleScale.value = withTiming(0.98, { duration: 700 }, () => {
      rippleOpacity.value = withTiming(0, { duration: 350 });
    });
    // Call notification after short delay for effect
    setTimeout(() => {
      onDisplayNotification();
    }, 150);
  };


  return (
     <SafeAreaView style={styles.safeArea}>
          <StatusBar
            barStyle="dark-content" 
            backgroundColor="#f6f8fc" 
            translucent={false}
          />
      <GestureHandlerRootView style={styles.container}>
        
     <RipButton
        style={styles.ripple}
        onTap={() => {
         handlePress()
        }}
      >
        <Text style={styles.buttonText}>Push</Text>
      </RipButton>
      
      </GestureHandlerRootView>
      </SafeAreaView>
    
  )
}

export default Notification

