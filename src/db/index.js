import { Database } from '@nozbe/watermelondb';
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite';

import schema from './schema';
import Message from '../models/Message';

const adapter = new SQLiteAdapter({
  schema,
  // (Optional) jsi: true, // Use JSI if you're on a high-performance New Architecture build
  onSetUpError: error => {
    console.error("Database failed to load", error);
  }
});

export const database = new Database({
  adapter,
  modelClasses: [Message],
});