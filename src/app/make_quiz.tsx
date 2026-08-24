import { AppButton } from "@/components/app-button";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { Stack, useLocalSearchParams } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { SymbolView } from "expo-symbols";
import { useEffect, useState } from "react";
import { Alert, Pressable, StyleSheet, TextInput, View } from "react-native";

import { Question } from "@/types";

export default function make_quiz() {
  const db = useSQLiteContext();
  const theme = useTheme();
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [quiz, setQuiz] = useState<Question[]>([]);
  const { id, name } = useLocalSearchParams<{ id: string; name: string }>();

  const loadQuiz = async () => {
    const rows = await db.getAllAsync<Question>('SELECT * FROM questions WHERE genre_id = ? ORDER BY id DESC', id);
    setQuiz(rows);
  };

  useEffect(() => { loadQuiz(); }, []);

  const handleAdd = async () => {
    const trimmed_q = question.trim();
    const trimmed_a = answer.trim();
    if (trimmed_q === '' || trimmed_a === '') return;
    await db.runAsync('INSERT INTO questions (genre_id,question,answer) VALUES (?,?,?)', id, trimmed_q, trimmed_a);
    setQuestion('');
    setAnswer('');
    loadQuiz();
  };

  const handleAlert = (id: number) => {
    Alert.alert(
      '削除しますか',
      'この問題を削除します',
      [{ text: 'キャンセル', style: 'cancel' }, { text: '削除', style: 'destructive', onPress: () => handleDelete(id) }]
    )
  }

  const handleDelete = async (id: number) => {
    await db.runAsync('DELETE FROM questions WHERE id = ?', id); // ①DBから削除
    setQuiz((prev) => prev.filter((g) => g.id !== id));         // ②stateからも削除
  };

  const inputStyle = [styles.input, { color: theme.text, borderColor: theme.border, backgroundColor: theme.backgroundElement }];

  return (
    <ThemedView style={styles.container}>
      <Stack.Screen options={{ title: name ? `${name} の問題作成` : 'クイズ作成' }} />

      <TextInput
        style={inputStyle}
        value={question}
        onChangeText={setQuestion}
        placeholder="問題を入力してください"
        placeholderTextColor={theme.textSecondary}
      />
      <TextInput
        style={inputStyle}
        value={answer}
        onChangeText={setAnswer}
        placeholder="答えを入力してください"
        placeholderTextColor={theme.textSecondary}
        onSubmitEditing={handleAdd}
      />
      <AppButton title="追加" onPress={handleAdd} />

      {quiz.map((g) => (
        <View key={g.id} style={[styles.card, { backgroundColor: theme.backgroundElement }]}>
          <View style={styles.cardText}>
            <ThemedText style={styles.qText}>{g.question}</ThemedText>
            <ThemedText type="small" themeColor="textSecondary">答え: {g.answer}</ThemedText>
          </View>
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
  input: { borderWidth: 1, borderRadius: 12, paddingVertical: 12, paddingHorizontal: 14, fontSize: 16 },
  card: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two, borderRadius: 12, padding: Spacing.three },
  cardText: { flex: 1, gap: 2 },
  qText: { fontSize: 16, fontWeight: '600' },
  trashBtn: { padding: Spacing.two },
});
