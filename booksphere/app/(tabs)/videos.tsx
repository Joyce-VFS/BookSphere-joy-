import React from 'react';
   import { SafeAreaView, Text } from 'react-native';
   import { useLocalSearchParams } from 'expo-router';

   export default function VideosScreen() {
     const { id } = useLocalSearchParams<{ id: string }>();
     return (
       <SafeAreaView>
         <Text>Videos Screen for ID: {id}</Text>
       </SafeAreaView>
     );
   }