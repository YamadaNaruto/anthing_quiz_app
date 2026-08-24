import { AppButton } from "@/components/app-button";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Spacing } from "@/constants/theme";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";

import { Question } from "@/types";

export default function do_quiz() {
    const db = useSQLiteContext();
    const router = useRouter();
    const {id ,name} = useLocalSearchParams<{id:string,name:string}>();
    const [question,setQuestion] = useState<Question[]>([]);
    const [reloadcount,setReloadcount] = useState(0);
    const [currentIndex,setCurrentIndex] = useState(0);
    const [showAnswer,setShowAnswer] = useState(false);
    const [Q_length,setQ_length] = useState(0);
    const handlelearned = () => {
        setReloadcount(c => c+1)
    }
    {/*useeffectで読み込み時にクイズをロードしてくる */}
    const loadQuestion = async () => {
        if(reloadcount === 0){
            const rows = await db.getAllAsync<Question>('SELECT * FROM questions WHERE genre_id = ? AND correct_count <= 5 ORDER BY RANDOM() LIMIT 10',id);
            setQuestion(rows);
            setQ_length(rows.length)
        }else{
            const allrows = await db.getAllAsync<Question>('SELECT * FROM questions WHERE genre_id = ? ORDER BY RANDOM() LIMIT 10',id);
            setQuestion(allrows);
            setQ_length(allrows.length)
        }
        }

        useEffect(() => { loadQuestion(); }, [reloadcount]);

        //クイズがなかった時の処理
        if(question.length === 0){
            return(
                <ThemedView style={styles.container}>
                    <Stack.Screen options={{title:name}}/>
                    <ThemedText style={styles.endTitle}>問題がありません</ThemedText>
                    <ThemedText type="small" themeColor="textSecondary" style={styles.centerMsg}>
                        学習済みの問題も含めて出題できます
                    </ThemedText>
                    <AppButton title="学習済みも含めて出題" variant="primary" onPress={handlelearned} />
                    <AppButton title="ホームへ" variant="secondary" onPress={() => router.dismissAll()} />
                </ThemedView>
            )
        }

    const handledisplay = () => {
        setShowAnswer(true)
    }

    const handlecorrect = async () => {
        {/*分かったなら次の問題に進む処理*/}
        setCurrentIndex(currentIndex+1);
        setShowAnswer(false);
        if(currentIndex<Q_length){
            await db.runAsync('UPDATE questions SET correct_count = correct_count+1 WHERE id = ?',question[currentIndex].id)
        }
    }
    const handlewrong = () => {
        {/*わかるまでもう一回出題するようにする */}
        setQuestion(prev => [...prev, question[currentIndex]]);
        setCurrentIndex(currentIndex+1);
        setShowAnswer(false);
    }

    if (currentIndex >= question.length){
        return (
        <ThemedView style={styles.container}>
            <Stack.Screen options={{title:name}}/>
            <ThemedText style={styles.endTitle}>🎉 クイズ終了</ThemedText>
            <AppButton title="ホームへ" variant="primary" onPress={() => router.dismissAll()} />
            <AppButton title="戻る" variant="secondary" onPress={() => router.back()} />
        </ThemedView>)
    }

  return (
    <ThemedView style={styles.container}>
      <Stack.Screen options={{title:name}}/>

      <ThemedText type="small" themeColor="textSecondary" style={styles.progress}>
        {currentIndex + 1} / {question.length}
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
