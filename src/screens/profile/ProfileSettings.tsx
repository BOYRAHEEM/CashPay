import React, { useState } from 'react';
import { View, Text, Switch } from 'react-native';
import { RoundedCard } from '../../components';
import { useAppTheme } from '../../theme/theme';

export default function ProfileSettings() {
  const { title, body } = useAppTheme();
  const [pinEnabled, setPinEnabled] = useState(true);
  const [faceUnlock, setFaceUnlock] = useState(true);

  return (
    <View style={{ flex: 1, backgroundColor: '#F7FAFF', padding: 16 }}>
      <Text style={title}>Security</Text>
      <RoundedCard style={{ padding: 16, marginTop: 12 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={body}>PIN enabled</Text>
          <Switch value={pinEnabled} onValueChange={setPinEnabled} />
        </View>
        <View style={{ height: 12 }} />
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={body}>Face unlock</Text>
          <Switch value={faceUnlock} onValueChange={setFaceUnlock} />
        </View>
      </RoundedCard>
    </View>
  );
}


