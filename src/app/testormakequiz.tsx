import { ThemedText } from "@/components/themed-text";
import { Link, Stack, useLocalSearchParams } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { useEffect, useState } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

type QUIZ = {id:string,question:string,answer:string};
export default function TestorMakequiz() {
  const db = useSQLiteContext();
  const {id, name} = useLocalSearchParams<{id:string; name:string}>();
  console.log(id,name)
  const [havequiz,setHavequiz] = useState(false);
  const loadQuiz = async () => {
        const rows = await db.getAllAsync<QUIZ>('SELECT * FROM questions WHERE genre_id = ? ORDER BY id DESC',id);
        if(rows.length != 0){
          setHavequiz(true);
        }
      };
      useEffect(() => { loadQuiz(); }, []);

  return (
     <View style={styles.container} >
      
        <Stack.Screen  options={{title: name}}/>
     
            
           <Link href={{ pathname: '/make_quiz', params: { id: id, name: name } }}  asChild>
             <TouchableOpacity style={styles.Buttons} >
                 <ThemedText style={styles.Buttontext}> クイズ作成</ThemedText>
             </TouchableOpacity>
           </Link>
           <Link href={ {pathname: "/do_quiz" , params: {id:id, name: name}}} asChild>
             <TouchableOpacity style={styles.Buttons} >
                 {havequiz && <ThemedText style={styles.Buttontext}> クイズする</ThemedText>}
             </TouchableOpacity>
           </Link>
           
         </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex:1,
    padding:50
    

  },
  Buttons: {
   
    alignItems: 'center',
  
  },
  Buttontext: {
    alignItems: 'center',
    
  },
  title: {
    textAlign: 'center',
  },
  
  
});