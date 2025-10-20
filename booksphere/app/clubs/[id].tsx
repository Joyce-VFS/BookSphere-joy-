import React from 'react';
   import { SafeAreaView, Text } from 'react-native';
   import { useLocalSearchParams } from 'expo-router';

   export default function ClubDetailScreen() {
     const { id } = useLocalSearchParams<{ id: string }>();
     return (
       <SafeAreaView>
         <Text>Club Detail Screen for ID: {id}</Text>
       </SafeAreaView>
     );
   }