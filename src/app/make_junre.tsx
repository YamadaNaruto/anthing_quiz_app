import { ThemedText } from "@/components/themed-text"
import { ThemedView } from "@/components/themed-view"
import { Spacing } from "@/constants/theme"
import { useTheme } from "@/hooks/use-theme"
import { Link, Stack } from "expo-router"
import { useSQLiteContext } from "expo-sqlite"
import { SymbolView } from "expo-symbols"
import { useEffect, useState } from "react"
import { Alert, Pressable, StyleSheet, TextInput, View } from "react-native"

import { Genre } from "@/types"

export default function make_junre() {
  const db = useSQLiteContext();
  const theme = useTheme();
  const [name, setName] = useState('');
  const [genres, setGenres] = useState<Genre[]>([]);

  const loadGenres = async () => {
    const rows = await db.getAllAsync<Genre>('SELECT * FROM genres ORDER BY id DESC');
    setGenres(rows);
  };

  useEffect(() => { loadGenres(); }, []);

  const handleAdd = async () => {
    const trimmed = name.trim();
    if (trimmed === '') return;
    await db.runAsync('INSERT INTO genres (name) VALUES (?)', trimmed);
    setName('');
    loadGenres();
  };

  const handleAlert = (id: number) => {
    Alert.alert(
      '削除しますか',
      'このジャンルと、その中の問題も削除されます',
      [{ text: 'キャンセル', style: 'cancel' }, { text: '削除', style: 'destructive', onPress: () => handleDelete(id) }]
    )
  }

  const handleDelete = async (id: number) => {
    await db.runAsync('DELETE FROM genres WHERE id = ?', id); // ①DBから削除
    setGenres((prev) => prev.filter((g) => g.id !== id));     // ②stateからも削除
  };

  return (
    <ThemedView style={styles.container}>
      <Stack.Screen options={{ title: 'ジャンル作成・選択' }} />

      {/* 入力欄と＋ボタンを横並びにする */}
      <View style={styles.inputRow}>
        <TextInput
          style={[styles.input, { color: theme.text, borderColor: theme.border, backgroundColor: theme.backgroundElement }]}
          value={name}
          onChangeText={setName}
          placeholder="新しいジャンル名を入力"
          placeholderTextColor={theme.textSecondary}
          onSubmitEditing={handleAdd}
        />
        <Pressable onPress={handleAdd} hitSlop={10} style={[styles.addBtn, { backgroundColor: theme.primary }]}>
          <SymbolView name="plus" size={22} tintColor="#ffffff" />
        </Pressable>
      </View>

      {/* 追加済みジャンルをカードで一覧表示(名前ボタン＝遷移、ゴミ箱＝削除) */}
      {genres.map((g) => (
        <View key={g.id} style={styles.genreRow}>
          <Link href={{ pathname: '/testormakequiz', params: { id: g.id, name: g.name } }} asChild>
            <Pressable style={StyleSheet.flatten([styles.genreCard, { backgroundColor: theme.backgroundElement }])}>
              <ThemedText style={styles.genreName}>{g.name}</ThemedText>
              <SymbolView name="chevron.right" size={16} tintColor={theme.textSecondary} />
            </Pressable>
          </Link>

          <Pressable onPress={() => handleAlert(g.id)} hitSlop={10} style={styles.trashBtn}>
            <SymbolView name="trash" size={20} tintColor={theme.danger} />
          </Pressable>
        </View>
      ))}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: Spacing.four, gap: Spacing.three },
  inputRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two },
  input: { flex: 1, borderWidth: 1, borderRadius: 12, paddingVertical: 12, paddingHorizontal: 14, fontSize: 16 },
  addBtn: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  genreRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two },
  genreCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  genreName: { fontSize: 16, fontWeight: '600' },
  trashBtn: { padding: Spacing.two },
});
