import React from "react";
import {
    View,
    Text,
    Image,
    StyleSheet,
    TouchableOpacity,
    Linking,
} from "react-native";

const NewsCard = ({ article }) => {

    const openArticle = () => {
        Linking.openURL(article.url);
    };

    return (
        <TouchableOpacity
            style={styles.card}
            activeOpacity={0.9}
            onPress={openArticle}
        >

            <Image
                source={{
                    uri:
                        article.image ||
                        "https://via.placeholder.com/300x200",
                }}
                style={styles.image}
            />

            <View style={styles.content}>

                <Text numberOfLines={2} style={styles.title}>
                    {article.title}
                </Text>

                <Text numberOfLines={3} style={styles.description}>
                    {article.description}
                </Text>

                <View style={styles.footer}>

                    <Text style={styles.author}>
                        {article.source.name}
                    </Text>

                    <Text style={styles.date}>
                        {new Date(article.publishedAt).toDateString()}
                    </Text>

                </View>

            </View>

        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({

    card: {
        backgroundColor: "#ffffff",

        width: "92%",
        alignSelf: "center",

        marginBottom: 20,
        borderRadius: 20,
        overflow: "hidden",

        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 5,
        },
        shadowOpacity: 0.15,
        shadowRadius: 8,

        elevation: 5,
    },

    image: {
        width: "100%",
        height: 220,
    },

    content: {
        padding: 15,
    },

    title: {
        fontSize: 20,
        fontWeight: "700",
        color: "#111",
        marginBottom: 10,
        lineHeight: 28,
    },

    description: {
        fontSize: 15,
        color: "#555",
        lineHeight: 22,
        marginBottom: 15,
    },

    footer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },

    author: {
        fontSize: 14,
        fontWeight: "600",
        color: "#007AFF",
    },

    date: {
        fontSize: 12,
        color: "#999",
    },

});

export default NewsCard;