import { ThemedText } from "@/components/themed-text";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { useEffect, useState } from "react";
import { Button, View } from "react-native";

type QUIZ = {id:number,question:string,answer:string}
export default function do_quiz() {
    const db = useSQLiteContext();
    const router = useRouter();
    const {id ,name} = useLocalSearchParams<{id:string,name:string}>();
    const [question,setQuestion] = useState<QUIZ[]>([]);
    const [answer,setAnswer] = useState('');
    const [currentIndex,setCurrentIndex] = useState(0);
    const [showAnswer,setShowAnswer] = useState(false);
    {/*useeffectで読み込み時にクイズをロードしてくる */}
    const loadQuestion = async () => {
        const rows = await db.getAllAsync<QUIZ>('SELECT * FROM questions WHERE genre_id = ? ORDER BY RANDOM() LIMIT 10',id);
        setQuestion(rows);
    }
    useEffect(() => { loadQuestion(); }, []);
    const handledisplay = () => {
        setShowAnswer(true)

    }
    const handlecorrect = () => {
        {/*分かったなら次の問題に進む処理*/}
        setCurrentIndex(currentIndex+1);
        setShowAnswer(false);

    }
    const handlewrong = () => {
        console.log("間違えた")
        {/*わかるまでもう一回出題するようにする */}
        setQuestion(prev => [...prev, question[currentIndex]]);
        setCurrentIndex(currentIndex+1);
        setShowAnswer(false);

    }
    if (question.length === 0 ){
        console.log("問題がありません");
        return
    }
    if (currentIndex >= question.length){
        console.log("クイズ終了");
        return (
        <View>
            <ThemedText>クイズ終了</ThemedText>
            <Button onPress={() => router.dismissAll()} title="ホーム"></Button>
            <Button title="戻る" onPress={() => router.back()}></Button>
        </View>)
        
    }
  return (
  
    <View>
      {/* クイズの雛形を作る*/}
      <ThemedText>Q:{question[currentIndex].question}</ThemedText>
      {/*handledisplayは答えを表示して，わかった，わからないを選択できるようにする*/}
      {!showAnswer && <Button onPress={handledisplay} title="答え表示"></Button>}
      {showAnswer && <ThemedText disabled ={true}>A:{question[currentIndex].answer}</ThemedText>}
      {showAnswer && <Button onPress={handlecorrect} title="わかった"></Button>}
      {showAnswer && <Button onPress={handlewrong} title="わからない"></Button>}
    </View>
  )
 }
