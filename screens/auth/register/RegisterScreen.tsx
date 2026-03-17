import { View, Text, StyleSheet,Image,TextInput,TouchableOpacity,useWindowDimensions,ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

import Icon from 'react-native-vector-icons/Ionicons';
import { Link } from 'expo-router';
export default function RegisterScreen() {
    const { width } = useWindowDimensions();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
const [showConfirmPassword, setShowConfirmPassword] = useState(false);
const [errors, setErrors] = useState({
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
});
const validateForm = () => {
  const newErrors: { name: string; email: string; password: string; confirmPassword: string; } = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
};

  // Name
  if (!name.trim()) newErrors.name = "Name is required";

  // Email
  if (!email.trim()) {
    newErrors.email = "Email is required";
  } else if (!/\S+@\S+\.\S+/.test(email)) {
    newErrors.email = "Invalid email address";
  }

  // Password
  if (!password) newErrors.password = "Password is required";
  else if (password.length < 6)
    newErrors.password = "Password must be at least 6 characters";

  // Confirm password
  if (!confirmPassword) newErrors.confirmPassword = "Confirm your password";
  else if (confirmPassword !== password)
    newErrors.confirmPassword = "Passwords do not match";

  setErrors(newErrors);

  return Object.keys(newErrors).length === 0;
};
const isValid = 
  name &&
  email &&
  password &&
  confirmPassword &&
  password === confirmPassword;
    return (
        <SafeAreaView style={[styles.container]}>
             <KeyboardAvoidingView
    behavior={Platform.OS === "ios" ? "padding" : undefined}
    style={{ flex: 1 }}
  >
    <ScrollView 
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ flexGrow: 1 }}
    >
            <View style={[styles.header]}>
                 <Image 
                          source={require("@/assets/images/authflow_icon.png")}
                          style={{ width: width * 0.3, height: width * 0.3 }}
                          resizeMode="contain"
                        />
                        <Text style={[styles.title]}>Create An Account</Text>
            </View>
            <View style={[styles.registerform]}>
                <View style={styles.inputContainer}>
                    <Text style={styles.label}>Name</Text>
                    <TextInput
                    placeholder='Enter your name'
                        style={styles.input}
                        onChangeText={setName}
                        placeholderTextColor="#999"
                        value={name}
                    />
                    {errors.name ? <Text style={styles.errorText}>{errors.name}</Text> : null}
                </View>

                <View style={styles.inputContainer}>
                    <Text style={styles.label}>Email Address</Text>
                    <View style={[styles.emailContainer]}>
                        <Icon
                                name='mail-outline'
                                size={22}
                                color="#666"
                                style={{paddingHorizontal:10}}
                            />
                        <TextInput
                        style={{flex:1,paddingVertical:10}}
                        onChangeText={setEmail}
                        placeholder='Enter your email address'
                        value={email}
                        placeholderTextColor="#999"
                        keyboardType="email-address"
                        autoCapitalize="none"
                        autoCorrect={false}
                    />
                        
                    </View>
                    {errors.email ? <Text style={styles.errorText}>{errors.email}</Text> : null}
                    
                </View>

                <View style={styles.inputContainer}>
                    <Text style={styles.label}>Password</Text>
                   <View style={styles.passwordContainer}>
                        <TextInput
                            style={styles.passwordInput}
                            onChangeText={setPassword}
                            value={password}
                            placeholderTextColor="#999"
                            placeholder="Enter your password"
                            secureTextEntry={!showPassword}
                            autoCorrect={false}
                        />

                        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}   style={{ padding: 5 }}>
                            <Icon
                                name={showPassword ? 'eye-off' : 'eye'}
                                size={22}
                                color="#666"
                            />
                        </TouchableOpacity>
                    </View>
                    {errors.password ? <Text style={styles.errorText}>{errors.password}</Text> : null}
                </View>

                <View style={styles.inputContainer}>
                    <Text style={styles.label}>Confirm Password</Text>
                    <View style={styles.passwordContainer}>
                        <TextInput
                            style={styles.passwordInput}
                            onChangeText={setConfirmPassword}
                            value={confirmPassword}
                            placeholderTextColor="#999"
                            placeholder="Confirm your password"
                            secureTextEntry={!showConfirmPassword}
                            autoCorrect={false}
                        />

                        <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}   style={{ padding: 5 }}>
                            <Icon
                                name={showConfirmPassword ? 'eye-off' : 'eye'}
                                size={22}
                                color="#666"
                            />
                        </TouchableOpacity>
                    </View>
                    {errors.confirmPassword ? <Text style={styles.errorText}>{errors.confirmPassword}</Text> : null}

     
                </View>
                <TouchableOpacity 
                style={[
                        styles.button,
                        { opacity:  isValid ? 1 : 0.5 },
                    ]}
                    disabled={!isValid}
                    onPress={() => {
                        if (validateForm()) {
                        console.log("Form is valid! Submit to API");
                        }
                    }}
                >
                <Text style={styles.buttonText}>Register</Text>
</TouchableOpacity>
<Text style={styles.linkText}>Have an account already? 
                <Link href="/" style={styles.link}> Log in</Link>
            </Text>
            </View>
            </ScrollView>
            </KeyboardAvoidingView>
            
            
        </SafeAreaView>
    );
}
const styles= StyleSheet.create({
    container:{
        flex:1,
        padding:10
    },
    header:{
      
          alignItems: "center",
            marginTop: 20,
            marginBottom: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: "800",
        color: "#007BFF",
        textAlign: "center",
        paddingTop:10,
      },
      registerform:{
        flex:1,
        paddingHorizontal:10,
        paddingVertical:20,
        alignItems:"center",
        gap:4,
        width:"100%",
         maxWidth: 400,

        
      },
      label:{
        fontSize: 16,
        fontWeight: "600",
        color: "#007BFF",
        textAlign: "center",
      },
      input: {
  borderWidth: 1,
  paddingVertical: 12,
  paddingHorizontal: 10,
  width: "100%",
  borderRadius: 10,
  borderColor: "#007BFF",
  backgroundColor: "#fff",
  color: "#000",
},
      inputContainer: {
        width: "100%",
         marginBottom: 16,
        alignItems:"flex-start",
        gap:6
      },
      emailContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: "#007BFF",
        backgroundColor: "#fff",
        borderRadius: 8,
        paddingHorizontal: 10,
        },
      passwordContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: "#007BFF",
        backgroundColor: "#fff",
        borderRadius: 8,
        paddingHorizontal: 10,
        },

        passwordInput: {
        flex: 1,
        paddingVertical: 10,
        paddingRight: 10,
        
        },
        button: {
  backgroundColor: "#007BFF",
  paddingVertical: 14,
  borderRadius: 10,
  width: "100%",
  alignItems: "center",
  marginTop: 20,

},
buttonText: {
  color: "#fff",
  fontWeight: "700",
  fontSize: 16,
},
linkText: {
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
    marginTop: 10,
},
link:{
    color:"#007BFF",
    fontWeight:"600"
},
errorText: {
  color: "red",
  fontSize: 12,
  marginTop: 4,
},
      
})