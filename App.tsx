import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Image } from 'react-native';
import { Provider } from 'react-redux';
import { store } from './src/app/store';
import TodoScreen from './src/screens/TodoScreen';
import ProfileScreen from './src/screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ focused }) => {
              let icon;
              if (route.name === 'Home') {
                icon = focused
                  ? require('./assets/icons/home-active.png')
                  : require('./assets/icons/home.png');
              } else if (route.name === 'Profile') {
                icon = focused
                  ? require('./assets/icons/profile-active.png')
                  : require('./assets/icons/profile.png');
              }
              return <Image source={icon} style={{ width: 25, height: 25 }} />;
            },
          })}
        >
          <Tab.Screen name="Home" component={TodoScreen} />
          <Tab.Screen name="Profile" component={ProfileScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </Provider>
  );
}
