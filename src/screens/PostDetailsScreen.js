import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams } from 'expo-router';
import AnimatedBackground from '../components/AnimatedBackground';

const PostDetailsScreen = () => {
    const { title, body } = useLocalSearchParams();

    return (
        <SafeAreaView style={styles.container} edges={[]}>
            <AnimatedBackground style={styles.gradient}>
                <View style={styles.content}>
                    <Text style={styles.title}>{title}</Text>
                    <Text style={styles.body}>{body}</Text>
                </View>
            </AnimatedBackground>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    gradient: {
        flex: 1,
    },
    content: {
        flex: 1,
        padding: 24,
        paddingTop: Platform.OS === 'android' ? 48 : 56,
        backgroundColor: 'rgba(255, 255, 255, 0.25)',
        marginHorizontal: 20,
        marginBottom: 20,
        borderRadius: 20,
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#1a1a1a',
        marginBottom: 16,
        textTransform: 'capitalize',
        fontFamily: 'Poppins_700Bold',
    },
    body: {
        fontSize: 16,
        color: '#333',
        lineHeight: 26,
        fontFamily: 'Poppins_400Regular',
    },
});

export default PostDetailsScreen;
