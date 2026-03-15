import { router } from "expo-router";
import React from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

const Register = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.hellotext}>Register</Text>
            <TextInput
                style={styles.input}
                placeholder="Username"
                />
            <TextInput
                style={styles.input}
                placeholder="Password"
                />
            <TouchableOpacity
                style={{ marginTop: 10, backgroundColor: "royalblue", padding: 10, borderRadius: 10 }}
                onPress={() => router.push('/register')} >

                <Text style={{ color: "white" }}>Create an account</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "Red"
    },

    hellotext: {
        color: "black",
        fontSize: 25,
    },

    input: {
        height: 40,
        width: 300,
        margin: 12,
        borderWidth: 1,
        padding: 10,
        borderRadius: 10
    },


})

export default Register;


