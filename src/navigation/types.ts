import { Song } from '../services';

export type RootStackParamList = {
  Welcome: undefined;
  SongList: undefined;
  SongDetails: { song: Song };
};

