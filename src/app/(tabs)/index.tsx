import { ThemedText } from '@/components/themed-text';
import * as Device from 'expo-device';
import { Link } from 'expo-router';
import { Platform, StyleSheet, TouchableOpacity, View } from 'react-native';

function getDevMenuHint() {
  if (Platform.OS === 'web') {
    return <ThemedText type="small">use browser devtools</ThemedText>;
  }
  if (Device.isDevice) {
    return (
      <ThemedText type="small">
        shake device or press <ThemedText type="code">m</ThemedText> in terminal
      </ThemedText>
    );
  }
  const shortcut = Platform.OS === 'android' ? 'cmd+m (or ctrl+m)' : 'cmd+d';
  return (
    <ThemedText type="small">
      press <ThemedText type="code">{shortcut}</ThemedText>
    </ThemedText>
  );
}

export default function HomeScreen() {
  return (
    <View style={styles.container} >
      <ThemedText style={styles.title}>いつでも・なんでもクイズ</ThemedText>
      <Link href="/make_junre" asChild>
        <TouchableOpacity style={styles.Buttons} >
            <ThemedText style={styles.Buttontext}> ジャンル作成</ThemedText>
        </TouchableOpacity>
      </Link>
      <Link href="/select_junre" asChild>
        <TouchableOpacity style={styles.Buttons} >
            <ThemedText style={styles.Buttontext}> ジャンル選択</ThemedText>
        </TouchableOpacity>
      </Link>
      <Link href="/all_junre_test" asChild>
        <TouchableOpacity style={styles.Buttons} >
            <ThemedText style={styles.Buttontext}> 全ジャンルでクイズ</ThemedText>
        </TouchableOpacity>
      </Link>
      
    </View>
  );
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
