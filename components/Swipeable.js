/* Swipeable.js: Swipeable list item from Chapter 24 with SlideInLeft animation from Chapter 25 */
import React, { useRef } from 'react';
import {
  View,
  ScrollView,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Animated, { SlideInLeft } from 'react-native-reanimated';

export default function Swipeable({ onSwipe, name }) {
  const scrollViewRef = useRef(null);

  function onScroll(e) {
    if (Math.round(e.nativeEvent.contentOffset.x) === 200) {
        // Reset scroll position so the item stays visible when returning
        scrollViewRef.current?.scrollTo({ x: 0, animated: false });
        onSwipe();
    }
  }

  const scrollProps = {
    horizontal: true,
    pagingEnabled: true,
    showsHorizontalScrollIndicator: false,
    scrollEventThrottle: 10,
    onScroll,
  };

  return (
    // Slide each item in from the left when it mounts (Chapter 25)
    <Animated.View entering={SlideInLeft} style={styles.swipeContainer}>
      <ScrollView ref={scrollViewRef} {...scrollProps}>
        <TouchableOpacity>
          <View style={styles.swipeItem}>
            <Text style={styles.swipeItemText}>{name}</Text>
          </View>
        </TouchableOpacity>
        <View style={styles.swipeBlank} />
      </ScrollView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  swipeContainer: {
    flex: 1,
    flexDirection: 'row',
    width: 200,
    height: 30,
    marginTop: 50,
  },
  swipeItem: {
    width: 200,
    height: 30,
    backgroundColor: 'azure',
    justifyContent: 'center',
    borderWidth: 1,
    borderRadius: 4,
    borderColor: 'slategrey',
  },
  swipeItemText: {
    textAlign: 'center',
    color: 'slategrey',
  },
  swipeBlank: {
    width: 200,
    height: 30,
  },
});