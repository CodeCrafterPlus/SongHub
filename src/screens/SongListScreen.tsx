import React, { useEffect, useState } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Text,
} from 'react-native';
import { LinearGradient } from 'react-native-linear-gradient';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SongItem } from '../components';
import { fetchSongs, Song } from '../services';
import { RootStackParamList } from '../navigation';
import { Colors, Spacing, Typography, Fonts, AppStrings, AppConfig } from '../constants';

type SongListScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'SongList'
>;

interface SongListScreenProps {
  navigation: SongListScreenNavigationProp;
}

const SongListScreen: React.FC<SongListScreenProps> = ({ navigation }) => {
  const [songs, setSongs] = useState<Song[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadSongs = async () => {
      try {
        setLoading(true);
        setError(null);
        const fetchedSongs = await fetchSongs();
        setSongs(fetchedSongs);
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : AppStrings.errors.loadSongs;
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    };

    loadSongs();
  }, []);

  const handleSongPress = (song: Song) => {
    navigation.navigate('SongDetails', { song });
  };

  if (loading) {
    return (
      <LinearGradient
        colors={Colors.gradientLight}
        style={styles.centerContainer}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Colors.primary} />
          <Text style={styles.loadingText}>{AppStrings.songList.loading}</Text>
        </View>
      </LinearGradient>
    );
  }

  if (error) {
    return (
      <LinearGradient
        colors={Colors.gradientLight}
        style={styles.centerContainer}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorIcon}>⚠️</Text>
          <Text style={styles.errorText}>{AppStrings.songList.error}</Text>
          <Text style={styles.errorSubtext}>{error}</Text>
        </View>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={Colors.gradientLight} style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{AppStrings.songList.title}</Text>
        <Text style={styles.headerSubtitle}>{songs.length} songs available</Text>
      </View>
      <FlatList
        data={songs}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <SongItem song={item} onPress={() => handleSongPress(item)} showDetails={true} />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.lg,
    paddingHorizontal: Spacing.xl,
    backgroundColor: 'transparent',
  },
  headerTitle: {
    fontSize: Typography.sizes.xxxl,
    fontFamily: Fonts.bold,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
    letterSpacing: Typography.letterSpacing.tight,
  },
  headerSubtitle: {
    fontSize: Typography.sizes.sm,
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
    color: Colors.accent,
  },
  listContent: {
    paddingBottom: Spacing.xl,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingContainer: {
    alignItems: 'center',
  },
  loadingText: {
    marginTop: Spacing.lg,
    fontSize: Typography.sizes.md,
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
    color: Colors.primary,
  },
  errorContainer: {
    alignItems: 'center',
    padding: Spacing.xxl,
  },
  errorIcon: {
    fontSize: Typography.sizes.huge,
    marginBottom: Spacing.lg,
  },
  errorText: {
    fontSize: Typography.sizes.xl,
    fontFamily: Fonts.bold,
    fontWeight: '700',
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  errorSubtext: {
    fontSize: Typography.sizes.sm,
    fontFamily: Fonts.regular,
    fontWeight: '400',
    color: Colors.textTertiary,
    textAlign: 'center',
  },
});

export default SongListScreen;

