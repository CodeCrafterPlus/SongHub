/**
 * App Constants
 * Application-wide constants, configuration, and settings
 */

import { Dimensions } from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export const AppConfig = {
  name: 'SongHub',
  version: '0.0.1',
  tagline: 'Your Music, Your Way',
  description: 'Discover and download your favorite songs with ease',
};

export const AppStrings = {
  welcome: {
    title: 'SongHub',
    tagline: 'Your Music, Your Way',
    description: 'Discover and download your favorite songs with ease',
    getStarted: 'Get Started',
    footer: 'Made with ❤️ for music lovers',
  },
  songList: {
    title: 'Discover Music',
    loading: 'Loading your music...',
    error: 'Oops! Something went wrong',
  },
  songDetails: {
    title: 'Song Details',
    download: 'Download',
    album: 'Album',
    duration: 'Duration',
  },
  download: {
    button: '⬇ Download',
    downloading: 'Downloading...',
    success: 'Success',
    failed: 'Download Failed',
    alreadyDownloaded: 'Already Downloaded',
    completed: 'Downloaded',
  },
  errors: {
    loadSongs: 'Failed to load songs',
    downloadFailed: 'Download failed. Please try again.',
    unknown: 'Unknown error occurred',
  },
};

export const StoragePaths = {
  android: {
    downloads: 'DownloadDirectoryPath',
  },
  ios: {
    documents: 'DocumentDirectoryPath',
  },
};

export const API = {
  useRemoteAPI: false,
  remoteURL: 'https://example.com/songs',
  timeout: 30000, // 30 seconds
};

export const FileConfig = {
  allowedFormats: ['.mp3', '.m4a', '.wav'],
  maxFileSize: 50 * 1024 * 1024, // 50MB
  defaultExtension: '.mp3',
};

export const UI = {
  thumbnail: {
    list: {
      width: 70,
      height: 70,
      borderRadius: 12,
    },
    details: {
      width: 320,
      height: 320,
      borderRadius: 24,
    },
  },
  card: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  button: {
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 10,
    minWidth: Math.max(130, Math.min(120, Math.round(SCREEN_WIDTH * 0.25))),
  },
};

