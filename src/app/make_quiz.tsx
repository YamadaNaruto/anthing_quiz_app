import { ThemedText } from "@/components/themed-text";
import { useLocalSearchParams } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { SymbolView } from "expo-symbols";
import { useEffect, useState } from "react";
import { Alert, Button, Pressable, StyleSheet, TextInput, View } from "react-native";

import { Question } from "@/types";

export default function make_quiz() {
    const db = useSQLiteContext();
    const [question,setQuestion] = useState('');
    const [answer,setAnswer] = useState('');
    const [quiz,setQuiz] = useState<Question[]>([]);
    //dbに追加するhandleAdd
    const {id, name} = useLocalSearchParams<{id:string; name:string}>();
    console.log(id,name);
    //クイズをロード
    const loadQuiz = async () => {
        const rows = await db.getAllAsync<Question>('SELECT * FROM questions WHERE genre_id = ? ORDER BY id DESC',id);
        setQuiz(rows);
      };

      useEffect(() => { loadQuiz(); }, []);

    const handleAdd = async () => {
        console.log("add処理開始")
    const trimmed_q = question.trim();
    const trimmed_a = answer.trim();
    if (trimmed_q === ''|| trimmed_a === '') return;
    await db.runAsync('INSERT INTO questions (genre_id,question,answer) VALUES (?,?,?)', id,trimmed_q,trimmed_a);
    setQuestion('');
    setAnswer('');
    loadQuiz();
  };

  const handleAlert = (id:number) => {
      Alert.alert(
        '削除しますか',
        '...',
        [{text:'キャンセル', style:'cancel'},{text:'はい',style:'destructive',onPress: ()=>handleDelete(id)}]

      )
    }
    const handleDelete = async (id: number) => {
    await db.runAsync('DELETE FROM questions WHERE id = ?', id); // ①DBから削除
    setQuiz((prev) => prev.filter((g) => g.id !== id));     // ②stateからも削除
  };
  return (

    <View style={styles.container} >
        <View>
                <TextInput
                  style={styles.input}
                  value={question}
                  onChangeText={setQuestion}
                  placeholder="クイズを入力してください"
                  onSubmitEditing={handleAdd}
                />
                <TextInput
                  style={styles.input}
                  value={answer}
                  onChangeText={setAnswer}
                  placeholder="答えを入力してください"
                  onSubmitEditing={handleAdd}
                />
        </View>
                <Button onPress={handleAdd} title="追加" />


                {quiz.map((g)=>(
                    <View key={g.id} style={styles.genreRow}>
                        <ThemedText>{g.question}</ThemedText>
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

  )
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12 },
  addButton: { padding: 4 },
  genreRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
});
