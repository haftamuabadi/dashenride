import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import RideCard from '../../src/components/RideCard';
import { getAvailableDrivers } from '../../src/services/mockApi';
import { Driver } from '../../src/types/Driver';
import { useRouter } from 'expo-router';

export default function RideScreen() {
  const router = useRouter();

  // Add photo, rating, completed rides to drivers
  const [drivers, setDrivers] = useState<Driver[]>(
    getAvailableDrivers().map((d) => ({
      ...d,
      photo: `https://randomuser.me/api/portraits/men/${d.id + 10}.jpg`,
      rating: Math.floor(Math.random() * 5) + 1,
      completedRides: Math.floor(Math.random() * 200),
    }))
  );

  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'eta' | ''>('');
  const [showFavorites, setShowFavorites] = useState(false);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  // Toggle favorite driver
  const toggleFavorite = (driverId: number) => {
    setFavorites((prev) =>
      prev.includes(driverId)
        ? prev.filter((id) => id !== driverId)
        : [...prev, driverId]
    );
  };

  // Filter + sort + favorites
  const filteredDrivers = drivers
    .filter((driver) =>
      driver.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter((driver) => (showFavorites ? favorites.includes(driver.id) : true))
    .sort((a, b) => (sortBy === 'eta' ? a.eta - b.eta : 0));

  // Pull-to-refresh
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setDrivers(
        getAvailableDrivers().map((d) => ({
          ...d,
          photo: `https://randomuser.me/api/portraits/men/${d.id + 10}.jpg`,
          rating: Math.floor(Math.random() * 5) + 1,
          completedRides: Math.floor(Math.random() * 200),
        }))
      );
      setRefreshing(false);
    }, 1000);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Available Drivers</Text>

      {/* Search Input */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#555" />
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Search drivers by name"
          style={styles.searchInput}
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')}>
            <Ionicons name="close-circle" size={20} color="#555" />
          </TouchableOpacity>
        )}
      </View>

      {/* Sort & Favorite Toggle */}
      <View style={styles.rowActions}>
        <TouchableOpacity
          style={styles.sortButton}
          onPress={() => setSortBy(sortBy === 'eta' ? '' : 'eta')}
        >
          <Text style={styles.sortText}>
            {sortBy === 'eta' ? 'ETA ↓' : 'Sort by ETA'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.favoriteToggle}
          onPress={() => setShowFavorites(!showFavorites)}
        >
          <Ionicons
            name={showFavorites ? 'heart' : 'heart-outline'}
            size={24}
            color={showFavorites ? '#e63946' : '#555'}
          />
        </TouchableOpacity>
      </View>

      {/* Driver List */}
      <FlatList
        data={filteredDrivers}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <RideCard
            driver={item}
            onPress={() =>
              router.push({
                pathname: '/tabs/profile', // <-- TS-safe
                params: { driverId: item.id.toString() },
              })
            }
            rightAction={
              <TouchableOpacity onPress={() => toggleFavorite(item.id)}>
                <Ionicons
                  name={favorites.includes(item.id) ? 'heart' : 'heart-outline'}
                  size={22}
                  color={favorites.includes(item.id) ? '#e63946' : '#555'}
                />
              </TouchableOpacity>
            }
          />
        )}
        contentContainerStyle={{ paddingBottom: 16 }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <Text style={styles.emptyText}>No drivers found.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f0f2f5' },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 16 },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    paddingVertical: 8,
  },

  rowActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },

  sortButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  sortText: { fontWeight: '600', color: '#44df2fff' },

  favoriteToggle: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },

  emptyText: { textAlign: 'center', marginTop: 40, color: '#555' },
});
