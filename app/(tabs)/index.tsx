
import React, { useEffect, useState } from "react";
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const { width, height } = Dimensions.get("window");

const CELL_SIZE = 20;
const BOARD_SIZE = 15;

export default function SnakeGame() {
  const [snake, setSnake] = useState([{ x: 0, y: 0 }]);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState("RIGHT");
  const [score, setScore] = useState(0);
  const [darkMode, setDarkMode] = useState(false); 
  useEffect(() => {
    const interval = setInterval(moveSnake, 300);
    return () => clearInterval(interval);
  }, [snake, direction]);

  const moveSnake = () => {
    const head = { ...snake[0] };
    if (direction === "UP") head.y -= 1;
    if (direction === "DOWN") head.y += 1;
    if (direction === "LEFT") head.x -= 1;
    if (direction === "RIGHT") head.x += 1;

    
    if (head.x === food.x && head.y === food.y) {
      setSnake([head, ...snake]);
      setScore(score + 1);

 
      setDarkMode(!darkMode);

      setFood({
        x: Math.floor(Math.random() * BOARD_SIZE),
        y: Math.floor(Math.random() * BOARD_SIZE),
      });
    } else {
      setSnake([head, ...snake.slice(0, -1)]);
    }
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: darkMode ? "black" : "white" }, 
      ]}
    >
      <View
        style={[
          styles.board,
          { backgroundColor: darkMode ? "#222" : "green" },
        ]}
      >
        <Text style={[styles.score, { color: darkMode ? "white" : "black" }]}>
          Score: {score}
        </Text>

        {/* Snake */}
        {snake.map((segment, index) => (
          <View
            key={index}
            style={{
              position: "absolute",
              width: CELL_SIZE,
              height: CELL_SIZE,
              backgroundColor: darkMode ? "cyan" : "pink", 
              left: segment.x * CELL_SIZE,
              top: segment.y * CELL_SIZE,
            }}
          />
        ))}

        {/* Food */}
        <View
          style={{
            position: "absolute",
            width: CELL_SIZE,
            height: CELL_SIZE,
            borderRadius: CELL_SIZE / 2,
            backgroundColor: "red",
            left: food.x * CELL_SIZE,
            top: food.y * CELL_SIZE,
          }}
        />
      </View>

      {/* Controles */}
      <View style={styles.controls}>
        <View style={styles.row}>
          <TouchableOpacity onPress={() => setDirection("UP")} style={styles.button}>
            <Text style={styles.arrow}>↑</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.row}>
          <TouchableOpacity onPress={() => setDirection("LEFT")} style={styles.button}>
            <Text style={styles.arrow}>←</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setDirection("DOWN")} style={styles.button}>
            <Text style={styles.arrow}>↓</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setDirection("RIGHT")} style={styles.button}>
            <Text style={styles.arrow}>→</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  board: {
    width: BOARD_SIZE * CELL_SIZE,
    height: BOARD_SIZE * CELL_SIZE,
    borderWidth: 3,
    borderColor: "white",
    position: "relative",
  },
  score: {
    position: "absolute",
    top: 5,
    left: 5,
    fontWeight: "bold",
    fontSize: 16,
  },
  controls: {
    marginTop: 50,
    alignItems: "center",
  },
  row: {
    flexDirection: "row",
    justifyContent: "center",
  },
  button: {
    backgroundColor: "#222",
    padding: 20,
    margin: 10,
    borderRadius: 10,
  },
  arrow: {
    color: "white",
    fontSize: 24,
  },
});
