// PlanetDetailScreen.js - Display detailed info for a selected Star Wars planet
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

export default function PlanetDetailScreen({ route }) {
  const { planet } = route.params;
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch individual planet details
  useEffect(() => {
    fetch(planet.url)
      .then((resp) => resp.json())
      .then((json) => {
        setDetails(json.result.properties);
        setLoading(false);
      })
      .catch(() => {
        setError('Unable to load planet details.');
        setLoading(false);
      });
  }, [planet.url]);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#333" />
        <Text style={styles.loadingText}>Loading {planet.name}...</Text>
      </View>
    );
  }

  if (error || !details) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error || 'No details available.'}</Text>
      </View>
    );
  }

  const rows = [
    { label: 'Climate', value: details.climate },
    { label: 'Terrain', value: details.terrain },
    { label: 'Population', value: details.population },
    { label: 'Diameter', value: `${details.diameter} km` },
    { label: 'Gravity', value: details.gravity },
    { label: 'Rotation Period', value: `${details.rotation_period} hours` },
    { label: 'Orbital Period', value: `${details.orbital_period} days` },
    { label: 'Surface Water', value: `${details.surface_water}%` },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{details.name}</Text>
      <View style={styles.card}>
        {rows.map((row) => (
          <View key={row.label} style={styles.row}>
            <Text style={styles.label}>{row.label}</Text>
            <Text style={styles.value}>{row.value}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  content: {
    padding: 20,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f8f9fa',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#555',
  },
  errorText: {
    fontSize: 16,
    color: '#c00',
    textAlign: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
    color: '#222',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#444',
  },
  value: {
    fontSize: 16,
    color: '#222',
    flexShrink: 1,
    textAlign: 'right',
    marginLeft: 16,
  },
});