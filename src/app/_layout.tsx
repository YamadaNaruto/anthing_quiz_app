import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { SQLiteProvider, type SQLiteDatabase } from 'expo-sqlite';
import { useColorScheme } from 'react-native';

async function migrateDbIfNeeded(db: SQLiteDatabase) {
    //起動時に一回だけ走る．テーブル作成やスキーマ更新をここで管理
    const DATABASE_VERSION = 2;
    const row = await db.getFirstAsync<{ user_version:number}>('PRAGMA user_version');
    let currentVersion = row?.user_version  ?? 0;
    if (currentVersion >= DATABASE_VERSION) return;//最新なら何もしない

    if(currentVersion === 0) {
        await db.execAsync(`
            PRAGMA journal_mode = 'wal';
            PRAGMA foreign_keys = ON;
            CREATE TABLE IF NOT EXISTS genres (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL
            );
            CREATE TABLE IF NOT EXISTS questions (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                genre_id INTEGER NOT NULL,
                question TEXT NOT NULL,
                answer TEXT NOT NULL,
                FOREIGN KEY (genre_id) REFERENCES genres(id) ON DELETE CASCADE
                );
            
            
            
            `);
            currentVersion = 1;
    }
    if (currentVersion === 1) {
      await db.execAsync(`ALTER TABLE questions ADD COLUMN correct_count INTEGER NOT NULL DEFAULT 0;`)
      currentVersion = 2
    }
    await db.execAsync(`PRAGMA user_version = ${DATABASE_VERSION}`);
}

SplashScreen.preventAutoHideAsync();
export default function TabLayout() {
  const colorScheme = useColorScheme();
  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />
        <SQLiteProvider databaseName='quiz.db' onInit={migrateDbIfNeeded}>
           <Stack screenOptions={{headerBackButtonDisplayMode:"minimal"}}>
                <Stack.Screen name="(tabs)" options={{ headerShown: false, title:'ホーム' } }  />
                <Stack.Screen name='make_junre' options={{title: 'ジャンル'}}/>
                <Stack.Screen name='all_junre_test' options={{title: '全ジャンルテスト'}}/>
            

              
           </Stack> 
        </SQLiteProvider>
      
    </ThemeProvider>
  );
}
