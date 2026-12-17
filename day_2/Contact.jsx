import { StatusBar } from "expo-status-bar";
import { View, Text, Image, StyleSheet, Button } from "react-native";

export default function Contact() {
    const user = {
        firstname: 'Hippolyte',
        lastname: 'Gautheron',
        formation: 'Mastère AIBD',
        email: 'hippolyte.gauth@gmail.com'
    }
    return(
        <View style={styles.container}>
            <View style={styles.banner} />
            <View style={styles.profile}>
                <Image source={require('./assets/avatar.jpg')} style={styles.avatar} />
                <View style={styles.profile_infos}>
                    <Text style={styles.profile_name}>{user.firstname} {user.lastname}</Text>
                    <Text style={styles.profile_formation}>{user.formation}</Text>
                    <Text style={styles.profile_mail}>{user.email}</Text>
                    <Button onPress={(() => console.log("Contact"))} title="Contacter"/>
                </View>
                <StatusBar style="auto" />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  banner: {
    width: '100%',
    height: 180,
    backgroundColor: '#4a6cf7',
  },
  profile: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    width:'100%',
  },
  profile_infos: {
    width: '100%',
    gap: 5,
    alignItems: 'center'
  },
  avatar: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginTop: -75, 
    borderWidth: 4,
    borderColor: '#fff',
  },
  profile_name: {
    fontWeight: 'bold',
    fontSize: 20
  },
  profile_formation: {
    color: '#000000a5'
  },
})