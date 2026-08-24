import { AppButton } from "@/components/app-button";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Spacing } from "@/constants/theme";
import { useRouter } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";

import { QuestionWithGenre } from "@/types";

export default function all_junre_test() {
    const db = useSQLiteContext();
    const router = useRouter();
    const [question, setQuestion] = useState<QuestionWithGenre[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [showAnswer, setShowAnswer] = useState(false);

    {/*useeffectで読み込み時にクイズをロードしてくる */}
    const loadQuestion = async () => {
        const rows = await db.getAllAsync<QuestionWithGenre>('SELECT questions.question,questions.answer,genres.name AS genreName FROM questions JOIN genres ON questions.genre_id = genres.id ORDER BY RANDOM() LIMIT 10');
        setQuestion(rows);
    }
    useEffect(() => { loadQuestion(); }, []);

    const handledisplay = () => {
        setShowAnswer(true)
    }
    const handlecorrect = () => {
        {/*分かったなら次の問題に進む処理*/}
        setCurrentIndex(currentIndex + 1);
        setShowAnswer(false);
    }
    const handlewrong = () => {
        {/*わかるまでもう一回出題するようにする */}
        setQuestion(prev => [...prev, question[currentIndex]]);
        setCurrentIndex(currentIndex + 1);
        setShowAnswer(false);
    }

    if (question.length === 0) {
        return (
            <ThemedView style={styles.container}>
                <ThemedText style={styles.endTitle}>問題がありません</ThemedText>
                <ThemedText type="small" themeColor="textSecondary" style={styles.centerMsg}>
                    ジャンルを作って問題を追加してください
                </ThemedText>
                <AppButton title="ホームへ" variant="primary" onPress={() => router.dismissAll()} />
            </ThemedView>
        )
    }
    if (currentIndex >= question.length) {
        return (
            <ThemedView style={styles.container}>
                <ThemedText style={styles.endTitle}>🎉 クイズ終了</ThemedText>
                <AppButton title="ホームへ" variant="primary" onPress={() => router.dismissAll()} />
            </ThemedView>
        )
    }

    return (
        <ThemedView style={styles.container}>
            <ThemedText type="small" themeColor="textSecondary" style={styles.progress}>
                {currentIndex + 1} / {question.length}・{question[currentIndex].genreName}
            </ThemedText>

            <ThemedView type="backgroundElement" style={styles.card}>
                <ThemedText style={styles.qText}>{question[currentIndex].question}</ThemedText>
            </ThemedView>

            {!showAnswer && <AppButton title="答えを見る" variant="secondary" onPress={handledisplay} />}

            {showAnswer && (
                <>
                    <ThemedView type="backgroundSelected" style={styles.answerCard}>
                        <ThemedText style={styles.aText}>{question[currentIndex].answer}</ThemedText>
                    </ThemedView>
                    <View style={styles.row}>
                        <AppButton title="わかった" variant="primary" onPress={handlecorrect} style={styles.flex1} />
                        <AppButton title="わからない" variant="danger" onPress={handlewrong} style={styles.flex1} />
                    </View>
                </>
            )}
        </ThemedView>
    )
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: Spacing.four, justifyContent: 'center', gap: Spacing.three },
  progress: { textAlign: 'center' },
  card: { borderRadius: 16, padding: Spacing.four, minHeight: 160, justifyContent: 'center' },
  qText: { fontSize: 22, fontWeight: '700', textAlign: 'center', lineHeight: 30 },
  answerCard: { borderRadius: 12, padding: Spacing.three },
  aText: { fontSize: 18, fontWeight: '600', textAlign: 'center' },
  row: { flexDirection: 'row', gap: Spacing.two },
  flex1: { flex: 1 },
  endTitle: { fontSize: 28, lineHeight: 36, fontWeight: '700', textAlign: 'center' },
  centerMsg: { textAlign: 'center' },
});
