import { ThemedText } from "@/components/themed-text";
import { useLocalSearchParams } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { useEffect, useState } from "react";
import { Button, StyleSheet, TextInput, View } from "react-native";


type QUIZ = {id:string,question:string,answer:string};

export default function make_quiz() {
    const db = useSQLiteContext();
    const [question,setQuestion] = useState('');
    const [answer,setAnswer] = useState('');
    const [quiz,setQuiz] = useState<QUIZ[]>([]);
    //dbに追加するhandleAdd
    const {id, name} = useLocalSearchParams<{id:string; name:string}>();
    console.log(id,name);
    //クイズをロード
    const loadQuiz = async () => {
        const rows = await db.getAllAsync<QUIZ>('SELECT * FROM questions WHERE genre_id = ? ORDER BY id DESC',id);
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
                <Button onPress={handleAdd}title="追加" />
                
                
                {quiz.map((g)=>(
                    <View key={g.id} style={styles.genreRow}>
                        <ThemedText>{g.question}</ThemedText>
                    </View>
                ))}
                      
    </View>
    
  )
}const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  input: {  borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12 },
  addButton: { padding: 4 },
  genreRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  Buttons: { flex: 1, backgroundColor: '#208AEF', paddingVertical: 12, paddingHorizontal: 16, borderRadius: 8 },
  Buttontext: { color: '#fff', textAlign: 'center' },
});
