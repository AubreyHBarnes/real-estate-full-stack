import React from 'react';
import { Alert, Image, ImageSourcePropType, SafeAreaView, ScrollView, Text, TouchableOpacity, View } from 'react-native';
//ImageSourcePropType was imported instead of applying the 'any' type, as the original solution and tutorial recommended.

import { login } from "@/app/lib/appwrite";
import icons from '@/constants/icons';
import images from '@/constants/images';
import { Redirect } from 'expo-router';
import { useGlobalContext } from './lib/global-provider';

const SignIn = () => {

    const { refetch, loading, isLoggedIn } = useGlobalContext();

    if(!loading && isLoggedIn) return <Redirect href="/" />

    const handleLogin = async () => {
        const result = await login();
        if (result) {
            refetch();
        } else {
            Alert.alert("Login failed");
        }
    }
    return (
        // SafeAreaView is used to make the content of the app visible above the status bar, regardless of the device
        <SafeAreaView className='bg-white h-full'>
            <ScrollView contentContainerClassName='h-full'>
                <Image source={images.onboarding as ImageSourcePropType} className="w-full h-4/6" resizeMode="contain" />
                <View className='px-10'>
                    <Text className='text-base text-center uppercase font-rubik text-black-200'>Welcome to Restate</Text>
                    <Text className='text-3xl font-rubik-bold text-black-300 text-center mt-2'>
                        Let{"\'"}s Get You Closer to {'\n'}
                        <Text className='text-primary-300'>Your Ideal Home</Text>
                    </Text>
                    <Text className='text-lg font-rubik text-black-200 text-center mt-12'>
                        Login to Restate with Google
                    </Text>
                    <TouchableOpacity onPress={handleLogin}
                    className='bg-white shadow-md shadow-zinc-300 rounded-full w-full py-4 mt-5'>
                        <View className='flex flex-row items-center justify-center'>
                            <Image 
                                source={icons.google as ImageSourcePropType}
                                className='w-5 h-5'
                                resizeMode='contain'
                            />
                            <Text className='text-lg font-rubik-medium text-black-300 ml-2'>
                                Continue with Google
                            </Text>

                        </View>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}

export default SignIn; 