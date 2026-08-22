import { ThemedText } from "@/components/themed-text"
import { Link, Stack } from "expo-router"
import { useSQLiteContext } from "expo-sqlite"
import { SymbolView } from "expo-symbols"
import { useEffect, useState } from "react"
import { Alert, Pressable, StyleSheet, TextInput, TouchableOpacity, View } from "react-native"

type Genre = { id: number; name: string };

export default function make_junre() {
  const db = useSQLiteContext();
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

  const handleAlert = (id:number) => {
    Alert.alert(
      '削除しますか',
      '...',
      [{text:'キャンセル', style:'cancel'},{text:'はい',style:'destructive',onPress: ()=>handleDelete(id)}]
      
    )
  }
  
  const handleDelete = async (id: number) => {
    await db.runAsync('DELETE FROM genres WHERE id = ?', id); // ①DBから削除
    setGenres((prev) => prev.filter((g) => g.id !== id));     // ②stateからも削除
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'ジャンル作成,選択' }} />

      {/* 入力欄と＋ボタンを横並びにする */}
      <View style={styles.row}>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="ジャンルを入力してください"
          onSubmitEditing={handleAdd}
        />
        <Pressable onPress={handleAdd} hitSlop={10} style={styles.addButton}>
          <SymbolView name="plus" size={28} tintColor="#208AEF" />
        </Pressable>
      </View>

      {/* 追加済みジャンルを一覧表示(名前ボタン＝遷移、＋＝別の処理) */}
      {genres.map((g) => (
        <View key={g.id} style={styles.genreRow}>
          <Link
            href={{ pathname: '/testormakequiz', params: { id: g.id, name: g.name } }}
            asChild
          >
            <TouchableOpacity style={styles.Buttons}>
              <ThemedText style={styles.Buttontext}>{g.name}</ThemedText>
            </TouchableOpacity>
          </Link>

          <Pressable
            onPress={() => handleAlert(g.id)}
            hitSlop={10}
            style={styles.addButton}
          >
            <SymbolView name="trash" size={24} tintColor="black" />
          </Pressable>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  input: { flex: 1, borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12 },
  addButton: { padding: 4 },
  genreRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  Buttons: { flex: 1, backgroundColor: '#208AEF', paddingVertical: 12, paddingHorizontal: 16, borderRadius: 8 },
  Buttontext: { color: '#fff', textAlign: 'center' },
});
