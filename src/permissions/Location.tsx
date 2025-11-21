import React from 'react'
import { Text, View } from 'react-native'
import { PermissionsAndroid } from 'react-native'

async function requestLocationPermission() {
  try {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      {
        title:'Location permission',
        message: 'This app needs to access your location',
        buttonNeutral:'Ask me later',
        buttonNegative:'Cancle',
        buttonPositive:'Ok'
      }
    )
    if (granted) {
      console.log('You can use location');
    } else {
      console.log('Location permission denied');
      }
  } catch (error) {
    console.warn(error)
  }
}

export default requestLocationPermission;
