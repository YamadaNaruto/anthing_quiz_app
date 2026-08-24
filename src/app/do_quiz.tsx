import { ThemedText } from "@/components/themed-text";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { useEffect, useState } from "react";
import { Button, View } from "react-native";

type QUIZ = {id:number,question:string,answer:string}
export default function do_quiz() {
    const db = useSQLiteContext();
    const router = useRouter();
    const {id ,name} = useLocalSearchParams<{id:string,name:string}>();
    const [question,setQuestion] = useState<QUIZ[]>([]);
    const [reloadcount,setLeloadcount] = useState(0);
    const [currentIndex,setCurrentIndex] = useState(0);
    const [showAnswer,setShowAnswer] = useState(false);
    const [Q_length,setQ_length] = useState(0);
    const handlelearned = () => {
        console.log("learned")
        setLeloadcount(c => c+1)

    }
    {/*useeffectで読み込み時にクイズをロードしてくる */}
    const loadQuestion = async () => {
        if(reloadcount === 0){
            const rows = await db.getAllAsync<QUIZ>('SELECT * FROM questions WHERE genre_id = ? AND correct_count <= 5 ORDER BY RANDOM() LIMIT 10',id); 
            setQuestion(rows);
            setQ_length(rows.length)
            console.log("未学習を出題")
            
        }else{
            const allrows = await db.getAllAsync<QUIZ>('SELECT * FROM questions WHERE genre_id = ? ORDER BY RANDOM() LIMIT 10',id);
            setQuestion(allrows);
            setQ_length(allrows.length)
            console.log("学習済みを出題")

        }
        
        
      
        }
        
        useEffect(() => { loadQuestion(); }, [reloadcount]);
        //クイズがなかった時の処理
        if(question.length === 0){
            console.log("クイズなし")
            console.log(reloadcount)
            return(
                <View>
                    <ThemedText>クイズがありません</ThemedText>
                    <Button onPress={() => router.dismissAll()} title="ホーム"></Button>
                    <Button onPress={handlelearned} title="学習済みクイズをテスト"></Button>


                </View>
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
        <Stack.Screen options={{title:name}}/>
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
