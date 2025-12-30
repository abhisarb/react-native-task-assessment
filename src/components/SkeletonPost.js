import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';

const SkeletonPost = () => {
    const opacity = useRef(new Animated.Value(0.3)).current;

    useEffect(() => {
        const loop = Animated.loop(
            Animated.sequence([
                Animated.timing(opacity, {
                    toValue: 0.7,
                    duration: 800,
                    useNativeDriver: true,
                }),
                Animated.timing(opacity, {
                    toValue: 0.3,
                    duration: 800,
                    useNativeDriver: true,
                }),
            ])
        );
        loop.start();
        return () => loop.stop();
    }, [opacity]);

    return (
        <View style={styles.card}>
            <Animated.View style={[styles.skeletonTitle, { opacity }]} />
            <Animated.View style={[styles.skeletonBody, { opacity }]} />
            <Animated.View style={[styles.skeletonBody, { opacity, width: '80%' }]} />
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        padding: 16,
        marginVertical: 8,
        marginHorizontal: 16,
        borderRadius: 8,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    skeletonTitle: {
        height: 20,
        backgroundColor: '#e1e1e1',
        borderRadius: 4,
        marginBottom: 12,
        width: '60%',
    },
    skeletonBody: {
        height: 14,
        backgroundColor: '#e1e1e1',
        borderRadius: 4,
        marginBottom: 8,
        width: '100%',
    },
});

export default SkeletonPost;
