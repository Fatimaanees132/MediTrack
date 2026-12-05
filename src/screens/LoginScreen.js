
import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  Alert
} from "react-native";
import { COLORS as C } from "../constants/theme";
import { Icon, Button, Field, Card } from "../components/UI";
import { isValidEmail, passwordStrength } from "../utils";

export default function LoginScreen({ onLogin }) {
  const [signup, setSignup] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState({});

  const strength = passwordStrength(password);

  const validate = () => {
    const e = {};

    if (signup && !name.trim())
      e.name = "Please enter your full name.";

    if (!isValidEmail(email))
      e.email = "Enter a valid email address.";

    if (password.length < 8 || strength.score < 4)
      e.password =
        "Use 8+ characters with uppercase, lowercase and a number or symbol.";

    if (signup && confirm !== password)
      e.confirm = "Passwords do not match.";

    setErrors(e);

    if (Object.keys(e).length) {
      Alert.alert(
        "Check your details",
        "Please correct the highlighted fields."
      );
      return;
    }

    onLogin({
      name: signup ? name.trim() : name.trim() || "Fatima",
      email: email.trim()
    });
  };

  return (
    <ScrollView
      contentContainerStyle={s.wrap}
      keyboardShouldPersistTaps="handled"
    >
      <View style={s.logo}>
        <Icon name="heart" color={C.white} size={30} />
      </View>

      <Text style={s.brand}>
        Medi<Text style={{ color: C.ochre }}>Track</Text>
      </Text>

      <Text style={s.tag}>
        Your health routine, thoughtfully organised.
      </Text>

      <Card style={s.card}>
        <Text style={s.title}>
          {signup ? "Create your account" : "Welcome back"}
        </Text>

        <Text style={s.sub}>
          {signup
            ? "Start building a healthier routine."
            : "Sign in to continue your care journey."}
        </Text>

        {signup ? (
          <Field
            label="FULL NAME"
            placeholder="e.g. Fatima Anees"
            value={name}
            onChangeText={setName}
            error={errors.name}
          />
        ) : null}

        <Field
          label="EMAIL ADDRESS"
          placeholder="name@example.com"
          value={email}
          onChangeText={v => {
            setEmail(v);
            setErrors(p => ({ ...p, email: null }));
          }}
          keyboardType="email-address"
          autoCapitalize="none"
          error={errors.email}
        />

        <Field
          label="PASSWORD"
          placeholder="At least 8 characters"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          error={errors.password}
        />

        {signup && password.length > 0 ? (
          <View style={s.strength}>
            <View style={s.strengthTrack}>
              {[1, 2, 3, 4, 5].map(n => (
                <View
                  key={n}
                  style={[
                    s.strengthPart,
                    n <= strength.score && {
                      backgroundColor:
                        strength.score <= 2
                          ? C.red
                          : strength.score <= 4
                          ? C.ochre
                          : C.green
                    }
                  ]}
                />
              ))}
            </View>

            <Text style={s.strengthText}>
              Password strength: {strength.label}
            </Text>
          </View>
        ) : null}

        {signup ? (
          <Field
            label="CONFIRM PASSWORD"
            placeholder="Re-enter password"
            value={confirm}
            onChangeText={setConfirm}
            secureTextEntry
            error={errors.confirm}
          />
        ) : null}

        <Button
          title={signup ? "Create account" : "Sign in"}
          onPress={validate}
        />

        <Pressable
          onPress={() => {
            setSignup(!signup);
            setErrors({});
          }}
        >
          <Text style={s.switch}>
            {signup
              ? "Already have an account? Sign in"
              : "New to MediTrack? Create account"}
          </Text>
        </Pressable>
      </Card>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  wrap: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    paddingVertical: 30
  },
  logo: {
    width: 64,
    height: 64,
    borderRadius: 22,
    backgroundColor: C.teal,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12
  },
  brand: {
    fontSize: 31,
    fontWeight: "900",
    color: C.ink,
    letterSpacing: -1
  },
  tag: {
    fontSize: 11,
    color: C.muted,
    marginTop: 6,
    marginBottom: 22,
    textAlign: "center"
  },
  card: {
    width: "100%",
    padding: 18
  },
  title: {
    fontSize: 21,
    fontWeight: "900",
    color: C.ink
  },
  sub: {
    fontSize: 11,
    color: C.muted,
    marginTop: 5,
    marginBottom: 20
  },
  switch: {
    fontSize: 11,
    color: C.teal,
    textAlign: "center",
    padding: 10,
    fontWeight: "800"
  },
  strength: {
    marginTop: -7,
    marginBottom: 13
  },
  strengthTrack: {
    flexDirection: "row",
    gap: 4
  },
  strengthPart: {
    height: 5,
    flex: 1,
    borderRadius: 4,
    backgroundColor: C.line
  },
  strengthText: {
    fontSize: 9,
    color: C.muted,
    marginTop: 5
  }
});
