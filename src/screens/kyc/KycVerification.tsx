import React, { useState } from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Button, RoundedCard } from '../../components';
import { useAppTheme } from '../../theme/theme';

export default function KycVerification({ navigation }: any) {
  const { title, body, colors } = useAppTheme();
  const [idPhoto, setIdPhoto] = useState<string | null>(null);
  const [selfie, setSelfie] = useState<string | null>(null);

  async function pick(kind: 'id' | 'selfie') {
    const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, quality: 0.7 });
    if (!res.canceled) {
      const uri = res.assets[0].uri;
      kind === 'id' ? setIdPhoto(uri) : setSelfie(uri);
    }
  }

  function submit() {
    // Navigation will be handled by AppNavigator
    navigation.goBack();
  }

  return (
    <View style={styles.container}>
      <Text style={[title, { margin: 20 }]}>Verify your identity</Text>
      <RoundedCard style={{ marginHorizontal: 20, padding: 16 }}>
        <Text style={body}>Upload a government ID</Text>
        <View style={{ height: 10 }} />
        {idPhoto ? (
          <Image source={{ uri: idPhoto }} style={styles.preview} />
        ) : null}
        <Button title={idPhoto ? 'Replace ID photo' : 'Upload ID'} onPress={() => pick('id')} />
      </RoundedCard>
      <View style={{ height: 16 }} />
      <RoundedCard style={{ marginHorizontal: 20, padding: 16 }}>
        <Text style={body}>Take a selfie for liveness</Text>
        <View style={{ height: 10 }} />
        {selfie ? (
          <Image source={{ uri: selfie }} style={styles.preview} />
        ) : null}
        <Button title={selfie ? 'Retake selfie' : 'Capture selfie'} onPress={() => pick('selfie')} />
      </RoundedCard>
      <View style={{ flex: 1 }} />
      <View style={{ padding: 20 }}>
        <Button title="Submit for review" onPress={submit} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7FAFF' },
  preview: { width: '100%', height: 160, borderRadius: 12, marginBottom: 12 }
});


