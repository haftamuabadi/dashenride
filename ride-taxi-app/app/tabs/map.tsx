import React from 'react';
import { SafeAreaView, View } from 'react-native';
import Header from '../../src/components/Header';
import MapView, { Marker } from 'react-native-maps';
import { getAvailableDrivers } from '../../src/services/mockApi';


export default function MapScreen() {
const drivers = getAvailableDrivers();


return (
<SafeAreaView style={{ flex: 1 }}>
<Header title="Map" />
<View style={{ flex: 1 }}>
<MapView
style={{ flex: 1 }}
initialRegion={{
latitude: 9.0220,
longitude: 38.7469,
latitudeDelta: 0.05,
longitudeDelta: 0.05,
}}
>
{drivers.map((d) => (
<Marker
key={d.id}
coordinate={{ latitude: d.location.lat, longitude: d.location.lng }}
title={d.name}
description={`${d.car} - ETA ${d.eta} mins`}
/>
))}
</MapView>
</View>
</SafeAreaView>
);
}