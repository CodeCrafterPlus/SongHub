import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Platform,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'react-native-linear-gradient';
import RNFS from 'react-native-fs';
import { Song } from '../services/songService';
import { Colors, Spacing, BorderRadius, Shadows, Typography } from '../constants/theme';
import { Fonts } from '../constants/fonts';
import { AppStrings, UI } from '../constants/app';
import Toast from './Toast';

interface SongItemProps {
  song: Song;
  onPress?: () => void;
  showDetails?: boolean;
}

const SongItem: React.FC<SongItemProps> = ({
  song,
  onPress,
  showDetails = true,
}) => {
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [isDownloaded, setIsDownloaded] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const windowWidth = Dimensions.get('window').width;
  const buttonWidth = windowWidth - UI.card.padding * 2 - Spacing.lg - Spacing.md;
  const buttonHeight = buttonWidth * 0.15;
  const buttonRadius = buttonHeight / 2;
  const buttonPadding = buttonWidth * 0.05;
  const buttonMargin = buttonWidth * 0.025;

  // Check if file already exists on mount
  useEffect(() => {
    const checkFileExists = async () => {
      try {
        const fileName = `${song.title.replace(/[^a-z0-9]/gi, '_')}.mp3`;
        const downloadPath =
          Platform.OS === 'android'
            ? `${RNFS.DownloadDirectoryPath}/${fileName}`
            : `${RNFS.DocumentDirectoryPath}/${fileName}`;
        const exists = await RNFS.exists(downloadPath);
        setIsDownloaded(exists);
      } catch (error) {
        // Silently fail if check fails
      }
    };
    checkFileExists();
  }, [song.title]);

  const handleDownload = async () => {
    try {
      setIsDownloading(true);
      setDownloadProgress(0);
      setIsDownloaded(false);

      // Determine download path based on platform
      const fileName = `${song.title.replace(/[^a-z0-9]/gi, '_')}.mp3`;
      const downloadPath =
        Platform.OS === 'android'
          ? `${RNFS.DownloadDirectoryPath}/${fileName}`
          : `${RNFS.DocumentDirectoryPath}/${fileName}`;

      // Check if file already exists
      const fileExists = await RNFS.exists(downloadPath);
      if (fileExists) {
        Alert.alert(
          AppStrings.download.alreadyDownloaded,
          `This song is already saved at:\n${downloadPath}`,
        );
        setIsDownloading(false);
        setIsDownloaded(true);
        return;
      }

      // Download the file with progress tracking
      const downloadJob = RNFS.downloadFile({
        fromUrl: song.url,
        toFile: downloadPath,
        begin: (res) => {
          console.log('Download started:', res);
        },
        progress: (res) => {
          if (res.contentLength > 0) {
            const progress = Math.round((res.bytesWritten / res.contentLength) * 100);
            setDownloadProgress(Math.min(progress, 100));
          } else {
            // If content length is unknown, show indeterminate progress
            setDownloadProgress(50);
          }
        },
      });

      const downloadResult = await downloadJob.promise;

      if (downloadResult.statusCode === 200) {
        setIsDownloaded(true);
        setDownloadProgress(100);
        setIsDownloading(false);
        setDownloadProgress(0);
        // Show custom success toast
        setToastMessage(`${song.title} downloaded successfully!`);
        setShowSuccessToast(true);
      } else {
        throw new Error(`Download failed with status: ${downloadResult.statusCode}`);
      }
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : AppStrings.errors.unknown;
      Alert.alert(AppStrings.download.failed, errorMessage);
      setIsDownloading(false);
      setDownloadProgress(0);
      setIsDownloaded(false);
    }
  };

  return (
    <>
      <Toast
        visible={showSuccessToast}
        message={toastMessage}
        type="success"
        duration={3000}
        onHide={() => setShowSuccessToast(false)}
      />
      <TouchableOpacity
        style={styles.container}
        onPress={onPress}
        activeOpacity={0.8}
        disabled={!onPress}>
        <View style={styles.thumbnailContainer}>
          <Image source={{ uri: song.thumbnail }} style={styles.thumbnail} />
          <View style={styles.thumbnailOverlay} />
        </View>
        <View style={styles.infoContainer}>
          <Text style={styles.title} numberOfLines={1}>
            {song.title}
          </Text>
          <Text style={styles.artist} numberOfLines={1}>
            {song.artist}
          </Text>
          {showDetails && (
            <View style={styles.albumContainer}>
              <Text style={styles.album} numberOfLines={1}>
                {song.album}
              </Text>
            </View>
          )}
        </View>
        <View style={styles.downloadButtonContainer}>
          <TouchableOpacity
            onPress={handleDownload}
            disabled={isDownloading || isDownloaded}
            activeOpacity={0.8}
            style={styles.downloadButtonWrapper}>
            {isDownloading ? (
              <View style={styles.downloadButton}>
                <View style={styles.progressContainer}>
                  <LinearGradient
                    colors={[Colors.success, '#45a049']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={[styles.progressBar, { width: `${downloadProgress}%` }]}
                  />
                </View>
                <Text style={styles.progressText}>{downloadProgress}%</Text>
              </View>
            ) : isDownloaded ? (
              <View style={[styles.downloadButton, styles.downloadedButton]}>
                <Text style={styles.downloadedText}>✓ {AppStrings.download.completed}</Text>
              </View>
            ) : (
              <LinearGradient
                colors={[Colors.gradientStart, Colors.gradientMiddle]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.downloadButton}>
                <Text style={styles.downloadButtonText}>{AppStrings.download.button}</Text>
              </LinearGradient>
            )}
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: UI.card.padding,
    backgroundColor: Colors.background,
    borderRadius: UI.card.borderRadius,
    marginBottom: UI.card.marginBottom,
    marginHorizontal: Spacing.xs,
    ...Shadows.medium,
  },
  thumbnailContainer: {
    position: 'relative',
    marginRight: Spacing.lg,
  },
  thumbnail: {
    width: UI.thumbnail.list.width,
    height: UI.thumbnail.list.height,
    borderRadius: UI.thumbnail.list.borderRadius,
    backgroundColor: Colors.border,
  },
  thumbnailOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: UI.thumbnail.list.borderRadius,
    backgroundColor: `${Colors.primary}1A`, // 10% opacity
  },
  infoContainer: {
    flex: 1,
    marginRight: Spacing.md,
  },
  title: {
    fontSize: Typography.sizes.md,
    fontFamily: Fonts.bold,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
    letterSpacing: Typography.letterSpacing.wide,
  },
  artist: {
    fontSize: Typography.sizes.sm,
    fontFamily: Fonts.medium,
    fontWeight: '500',
    color: Colors.accent,
    marginBottom: Spacing.xs,
  },
  albumContainer: {
    marginTop: Spacing.xs / 2,
  },
  album: {
    fontSize: Typography.sizes.xs,
    fontFamily: Fonts.regular,
    fontWeight: '400',
    color: Colors.textTertiary,
  },
  downloadButtonContainer: {
    borderRadius: UI.button.borderRadius,
    overflow: 'hidden',
    minWidth: UI.button.minWidth,
    width: UI.button.minWidth,
  },
  downloadButtonWrapper: {
    width: '100%',
    minWidth: UI.button.minWidth,
  },
  downloadButton: {
    paddingHorizontal: UI.button.paddingHorizontal,
    paddingVertical: UI.button.paddingVertical,
    borderRadius: UI.button.borderRadius,
    minWidth: UI.button.minWidth,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.buttonPrimary,
    overflow: 'hidden',
  },
  downloadButtonText: {
    color: Colors.buttonText,
    fontSize: Typography.sizes.sm,
    fontFamily: Fonts.bold,
    fontWeight: '700',
    letterSpacing: Typography.letterSpacing.wider,
  },
  progressContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: Colors.buttonDisabled,
    justifyContent: 'center',
    borderRadius: UI.button.borderRadius,
  },
  progressBar: {
    height: '100%',
    borderRadius: UI.button.borderRadius,
  },
  progressText: {
    color: Colors.buttonText,
    fontSize: Typography.sizes.xs,
    fontFamily: Fonts.bold,
    fontWeight: '700',
    zIndex: 10,
    position: 'relative',
  },
  downloadedButton: {
    backgroundColor: Colors.success,
  },
  downloadedText: {
    color: Colors.buttonText,
    fontSize: Typography.sizes.xs,
    fontFamily: Fonts.bold,
    fontWeight: '700',
    letterSpacing: Typography.letterSpacing.wider,
  },
});

export default SongItem;

