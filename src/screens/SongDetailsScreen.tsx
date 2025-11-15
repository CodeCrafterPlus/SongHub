import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { LinearGradient } from 'react-native-linear-gradient';
import { RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SongItem } from '../components';
import { RootStackParamList } from '../navigation';
import { Colors, Spacing, BorderRadius, Shadows, Typography, Fonts, AppStrings, UI } from '../constants';

type SongDetailsScreenRouteProp = RouteProp<RootStackParamList, 'SongDetails'>;
type SongDetailsScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'SongDetails'
>;

interface SongDetailsScreenProps {
  route: SongDetailsScreenRouteProp;
  navigation: SongDetailsScreenNavigationProp;
}

const SongDetailsScreen: React.FC<SongDetailsScreenProps> = ({
  route,
  navigation,
}) => {
  const { song } = route.params;

  return (
    <LinearGradient colors={Colors.gradientLight} style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <View style={styles.thumbnailWrapper}>
          <View style={styles.thumbnailShadow}>
            <Image source={{ uri: song.thumbnail }} style={styles.thumbnail} />
          </View>
        </View>
        <View style={styles.detailsContainer}>
          <Text style={styles.title}>{song.title}</Text>
          <Text style={styles.artist}>{song.artist}</Text>
          <View style={styles.infoRow}>
            <View style={styles.infoBadge}>
              <Text style={styles.infoLabel}>{AppStrings.songDetails.album}</Text>
              <Text style={styles.infoValue}>{song.album}</Text>
            </View>
            <View style={styles.infoBadge}>
              <Text style={styles.infoLabel}>{AppStrings.songDetails.duration}</Text>
              <Text style={styles.infoValue}>{song.duration}</Text>
            </View>
          </View>
        </View>
        <View style={styles.downloadSection}>
          <Text style={styles.downloadSectionTitle}>{AppStrings.songDetails.download}</Text>
          <SongItem song={song} showDetails={false} />
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.xl * 2,
    alignItems: 'center',
  },
  thumbnailWrapper: {
    marginBottom: Spacing.xxxl,
    alignItems: 'center',
  },
  thumbnailShadow: {
    ...Shadows.large,
    shadowColor: Colors.primary,
  },
  thumbnail: {
    width: UI.thumbnail.details.width,
    height: UI.thumbnail.details.height,
    borderRadius: UI.thumbnail.details.borderRadius,
    backgroundColor: Colors.border,
  },
  detailsContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: Spacing.xxxl,
    paddingHorizontal: Spacing.xxl,
  },
  title: {
    fontSize: Typography.sizes.xxxl,
    fontFamily: Fonts.bold,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
    textAlign: 'center',
    letterSpacing: Typography.letterSpacing.tight,
  },
  artist: {
    fontSize: Typography.sizes.xl,
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
    color: Colors.accent,
    marginBottom: Spacing.xxl,
    textAlign: 'center',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
  },
  infoBadge: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: Spacing.lg,
    borderRadius: BorderRadius.xl,
    alignItems: 'center',
    marginHorizontal: Spacing.sm,
    ...Shadows.small,
    shadowColor: Colors.primary,
  },
  infoLabel: {
    fontSize: Typography.sizes.xs,
    fontFamily: Fonts.semiBold,
    fontWeight: '600',
    color: Colors.textTertiary,
    marginBottom: Spacing.xs,
    textTransform: 'uppercase',
    letterSpacing: Typography.letterSpacing.wider,
  },
  infoValue: {
    fontSize: Typography.sizes.md,
    fontFamily: Fonts.bold,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  downloadSection: {
    width: '100%',
    paddingHorizontal: Spacing.xl,
  },
  downloadSectionTitle: {
    fontSize: Typography.sizes.xl,
    fontFamily: Fonts.bold,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: Spacing.lg,
    paddingHorizontal: Spacing.xs,
  },
});

export default SongDetailsScreen;

