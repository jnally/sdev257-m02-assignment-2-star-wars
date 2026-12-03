/* SpaceshipsScreens.js: Fetch starships info from https://www.swapi.tech/api/starships for SpaceshipsScreens of Star Wars app*/
import React, { useState, useEffect } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import SearchBar from '../components/SearchBar';
import Swipeable from '../components/Swipeable';
import ItemModal from '../components/ItemModal';
import LazyImage from '../components/LazyImage';

export default function SpaceshipsScreen() {
  const [data, setData] = useState([]);
  const [modalText, setModalText] = useState('');
  const [modalVisible, setModalVisible] = useState(false);

  // Fetch data
  useEffect(() => {
    fetch('https://www.swapi.tech/api/starships')
      .then((resp) => resp.json())
      .then((json) => {
        setData(json.results);
      });
  }, []);

  // Show modal when an item is swiped
  function onSwipe(name) {
    return () => {
      setModalText(name);
      setModalVisible(true);
    };
  }

  // Render scrollable list of swipeable Star Wars ships - now with search bar
  return (
    <View style={styles.container}>
      <LazyImage
        style={{ width: 200, height: 100 }}
        resizeMode="contain"
        source={require('../assets/SpaceShipsScreen.png')}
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
            onSwipe={onSwipe(item.name)}
          />
        ))}
      </ScrollView>
      <ItemModal
        visible={modalVisible}
        itemText={modalText}
        onPressClose={() => setModalVisible(false)}
        onRequestClose={() => setModalVisible(false)}
      />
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