import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const AnimatedLinearGradient = Animated.createAnimatedComponent(LinearGradient);

const AnimatedBackground = ({ children, style }) => {
    const animatedValue = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.loop(
            Animated.sequence([
                Animated.timing(animatedValue, {
                    toValue: 1,
                    duration: 3000,
                    useNativeDriver: false,
                }),
                Animated.timing(animatedValue, {
                    toValue: 0,
                    duration: 3000,
                    useNativeDriver: false,
                }),
            ])
        ).start();
    }, [animatedValue]);

    const color1 = animatedValue.interpolate({
        inputRange: [0, 1],
        outputRange: ['#ffffff', '#e0e7ff'],
    });

    const color2 = animatedValue.interpolate({
        inputRange: [0, 1],
        outputRange: ['#e0e7ff', '#c7d2fe'],
    });

    const color3 = animatedValue.interpolate({
        inputRange: [0, 1],
        outputRange: ['#c7d2fe', '#a5b4fc'],
    });

    return (
        <AnimatedLinearGradient
            colors={[color1, color2, color3]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.gradient, style]}
        >
            {children}
        </AnimatedLinearGradient>
    );
};

const styles = StyleSheet.create({
    gradient: {
        flex: 1,
    },
});

export default AnimatedBackground;
