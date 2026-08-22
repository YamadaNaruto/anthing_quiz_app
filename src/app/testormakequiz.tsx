import { ThemedText } from "@/components/themed-text";
import { Link, Stack, useLocalSearchParams } from "expo-router";
import { StyleSheet, TouchableOpacity, View } from "react-native";

export default function TestorMakequiz() {
  const {id, name} = useLocalSearchParams<{id:string; name:string}>();
  console.log(id,name)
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
                 <ThemedText style={styles.Buttontext}> クイズする</ThemedText>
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