import { AppButton } from "@/components/app-button";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Spacing } from "@/constants/theme";
import { Link, Stack, useLocalSearchParams } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { useEffect, useState } from "react";
import { StyleSheet } from "react-native";

import { Question } from "@/types";

export default function TestorMakequiz() {
  const db = useSQLiteContext();
  const { id, name } = useLocalSearchParams<{ id: string; name: string }>();
  const [havequiz, setHavequiz] = useState(false);

  const loadQuiz = async () => {
    const rows = await db.getAllAsync<Question>('SELECT * FROM questions WHERE genre_id = ? ORDER BY id DESC', id);
    if (rows.length != 0) {
      setHavequiz(true);
    }
  };
  useEffect(() => { loadQuiz(); }, []);

  return (
    <ThemedView style={styles.container}>
      <Stack.Screen options={{ title: name }} />

      <Link href={{ pathname: '/make_quiz', params: { id, name } }} asChild>
        <AppButton title="✏️  クイズを作成する" variant="primary" style={styles.button} />
      </Link>

      {havequiz ? (
        <Link href={{ pathname: '/do_quiz', params: { id, name } }} asChild>
          <AppButton title="🎯  クイズに挑戦する" variant="secondary" style={styles.button} />
        </Link>
      ) : (
        <ThemedText type="small" themeColor="textSecondary" style={styles.hint}>
          まだ問題がありません。まずはクイズを作成しましょう。
        </ThemedText>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.four,
    justifyContent: 'center',
    gap: Spacing.three,
  },
  button: {
    width: '100%',
  },
  hint: {
    textAlign: 'center',
  },
});
