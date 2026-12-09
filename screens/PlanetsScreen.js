/* PlanetsScreen.js: Fetch planets info from https://www.swapi.tech/api/planets for PlanetsScreen of Star Wars app*/
import React, { useState, useEffect } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import SearchBar from '../components/SearchBar';
import Swipeable from '../components/Swipeable';
import LazyImage from '../components/LazyImage';

export default function PlanetsScreen({ navigation }) {
  const [data, setData] = useState([]);

  // Fetch data
  useEffect(() => {
    fetch('https://www.swapi.tech/api/planets')
      .then((resp) => resp.json())
      .then((json) => {
        setData(json.results);
      });
  }, []);

  // Navigate to detail screen when an item is swiped
  function onSwipe(item) {
    return () => {
      navigation.navigate('PlanetDetail', { planet: item });
    };
  }

  // Render scrollable list of swipeable Star Wars planets - now with search bar
  return (
    <View style={styles.container}>
      <LazyImage
        style={{ width: 200, height: 100 }}
        resizeMode="contain"
        source={require('../assets/PlanetsScreen.png')}
      />
      <SearchBar />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
      >
        {data.map((item) => (
          <Swipeable
            key={item.uid}
            name={item.name}
            onSwipe={onSwipe(item)}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
  },
  scroll: {
    height: 1,
    alignSelf: 'stretch',
  },
  scrollContent: {
    alignItems: 'center',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  item: {
    margin: 5,
    padding: 5,
    fontSize: 18,
  },
});