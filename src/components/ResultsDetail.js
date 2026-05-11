import React from 'react';
import { View, Text, StyleSheet, FlatList , Image} from 'react-native';

const ResultsDetail = ({ result }) => {
    //Show name, rating, review count and image of the restaurant
    return <View style={styles.container}>
        <Image style={styles.image} source={{ uri: result.image_url }} />
        <Text style={styles.name}>{result.name}</Text>
        <Text>
            {result.rating} Stars, 
            {result.review_count} Reviews
            </Text>
    </View>
}

const styles = StyleSheet.create({
    container: {
        marginLeft: 15,
    },
    image: {
        width: 250,
        height: 200,
        borderRadius: 10,
        marginBottom: 5
    },
    name: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',}
});

export default ResultsDetail;