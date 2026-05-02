import { useState, useEffect } from "react";
import {
  ScrollView,
  Text,
  View,
  TouchableOpacity,
  Dimensions,
  Animated,
  StyleSheet,
  Easing,
} from "react-native";

const { width } = Dimensions.get("window");
const CARD_WIDTH = width - 32;

// Componente con animación de entrada y escala táctil
function AnimatedCard({ title, description, delay = 0 }: {
  title: string;
  description: string;
  delay?: number;
}) {
  const scale = new Animated.Value(1);
  const opacity = new Animated.Value(0);
  const translateY = new Animated.Value(20);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 400,
        delay,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 400,
        delay,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const onPressIn = () => {
    Animated.spring(scale, {
      toValue: 0.96,
      useNativeDriver: true,
    }).start();
  };

  const onPressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View
      style={[
        styles.card,
        {
          opacity,
          transform: [{ translateY }, { scale }],
        },
      ]}
    >
      <TouchableOpacity
        activeOpacity={1}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        style={styles.cardTouchable}
      >
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardDescription}>{description}</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

// Botón con animación de escala
function AnimatedButton({ label, primary = true }: {
  label: string;
  primary?: boolean;
}) {
  const scale = new Animated.Value(1);

  const onPressIn = () => {
    Animated.spring(scale, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const onPressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <TouchableOpacity
        activeOpacity={1}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
      >
        <View
          style={[
            styles.button,
            primary ? styles.buttonPrimary : styles.buttonSecondary,
          ]}
        >
          <Text
            style={[
              styles.buttonText,
              primary ? styles.buttonTextPrimary : styles.buttonTextSecondary,
            ]}
          >
            {label}
          </Text>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

export default function Index() {
  const headerOpacity = new Animated.Value(0);
  const headerTranslateY = new Animated.Value(-20);
  const headerScale = new Animated.Value(0.8);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(headerOpacity, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(headerTranslateY, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(headerScale, {
        toValue: 1,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Header con jerarquía visual y animación */}
      <Animated.View
        style={[
          styles.header,
          {
            opacity: headerOpacity,
            transform: [{ translateY: headerTranslateY }, { scale: headerScale }],
          },
        ]}
      >
        <View style={styles.logoContainer}>
          <Text style={styles.logoText}>V</Text>
        </View>
        <Text style={styles.headerTitle}>Bienvenido</Text>
        <Text style={styles.headerSubtitle}>
          Descubre nuestra nueva interfaz con diseño moderno
        </Text>
      </Animated.View>

      {/* Sección de acciones - Jerarquía visual clara */}
      <View style={styles.section}>
        <Text style={styles.sectionLabel}>ACCIONES RÁPIDAS</Text>
        <View style={styles.buttonRow}>
          <View style={styles.buttonFlex}>
            <AnimatedButton label="Comenzar" primary />
          </View>
          <View style={styles.buttonFlex}>
            <AnimatedButton label="Más info" primary={false} />
          </View>
        </View>
      </View>

      {/* Tarjetas con animación escalonada */}
      <View style={styles.section}>
        <Text style={styles.sectionLabel}>CARACTERÍSTICAS</Text>
        <View style={styles.cardsContainer}>
          <AnimatedCard
            title="Diseño Visual"
            description="Jerarquía clara usando tamaños, colores y pesos de fuente para guiar la atención del usuario."
            delay={200}
          />
          <AnimatedCard
            title="Motion Design"
            description="Animaciones fluidas y micro-interacciones que mejoran la experiencia y dan feedback visual."
            delay={350}
          />
          <AnimatedCard
            title="Interacciones"
            description="Respuesta táctil inmediata con efectos de escala y transiciones suaves en cada elemento."
            delay={500}
          />
        </View>
      </View>

      {/* Footer con estadísticas */}
      <View style={styles.statsContainer}>
        <Text style={styles.statsTitle}>EN NÚMEROS</Text>
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>98%</Text>
            <Text style={styles.statLabel}>Satisfacción</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>24/7</Text>
            <Text style={styles.statLabel}>Soporte</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>5.0</Text>
            <Text style={styles.statLabel}>Calificación</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 40,
  },
  // Header
  header: {
    alignItems: "center",
    marginBottom: 32,
    marginTop: 16,
  },
  logoContainer: {
    width: 80,
    height: 80,
    backgroundColor: "#2563EB",
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    shadowColor: "#2563EB",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  logoText: {
    color: "#FFFFFF",
    fontSize: 36,
    fontWeight: "bold",
  },
  headerTitle: {
    fontSize: 30,
    fontWeight: "800",
    color: "#111827",
    textAlign: "center",
  },
  headerSubtitle: {
    fontSize: 16,
    color: "#6B7280",
    marginTop: 8,
    textAlign: "center",
    lineHeight: 24,
  },
  // Sections
  section: {
    marginBottom: 32,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: "#9CA3AF",
    letterSpacing: 1.5,
    marginBottom: 12,
  },
  // Buttons
  buttonRow: {
    flexDirection: "row",
    gap: 12,
  },
  buttonFlex: {
    flex: 1,
  },
  button: {
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  buttonPrimary: {
    backgroundColor: "#2563EB",
  },
  buttonSecondary: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#2563EB",
  },
  buttonText: {
    textAlign: "center",
    fontWeight: "700",
    fontSize: 16,
  },
  buttonTextPrimary: {
    color: "#FFFFFF",
  },
  buttonTextSecondary: {
    color: "#2563EB",
  },
  // Cards
  cardsContainer: {
    gap: 12,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#F3F4F6",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  cardTouchable: {
    padding: 20,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 14,
    color: "#6B7280",
    lineHeight: 20,
  },
  // Stats
  statsContainer: {
    backgroundColor: "#EFF6FF",
    borderRadius: 16,
    padding: 20,
  },
  statsTitle: {
    fontSize: 11,
    fontWeight: "700",
    color: "#1D4ED8",
    letterSpacing: 1.5,
    marginBottom: 12,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  statItem: {
    alignItems: "center",
  },
  statValue: {
    fontSize: 24,
    fontWeight: "800",
    color: "#2563EB",
  },
  statLabel: {
    fontSize: 12,
    color: "#3B82F6",
    marginTop: 4,
  },
});
