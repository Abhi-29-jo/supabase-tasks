import React from 'react';
import { Button, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export type Task = {
  id: string;
  task_title: string;
  is_completed: boolean;
};

type TaskItemProps = {
  task: Task;
  onToggle: (id: string, currentState: boolean) => void;
  onDelete: (id: string) => void;
};

const TaskItem: React.FC<TaskItemProps> = ({ task, onToggle, onDelete }) => {
  return (
    <View style={styles.taskContainer}>
      <TouchableOpacity
        style={styles.taskTextContainer}
        onPress={() => onToggle(task.id, task.is_completed)}
      >
        <Text style={[styles.taskText, task.is_completed && styles.taskCompleted]}>
          {task.task_title}
        </Text>
      </TouchableOpacity>
      <Button title="Delete" color="#d9534f" onPress={() => onDelete(task.id)} />
    </View>
  );
};

const styles = StyleSheet.create({
  taskContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderColor: '#eee',
    borderRadius: 5,
    marginBottom: 8, 
  },
  taskTextContainer: {
    flex: 1,
    marginRight: 10,
  },
  taskText: {
    fontSize: 16,
    color: '#333',
  },
  taskCompleted: {
    textDecorationLine: 'line-through',
    color: '#aaa',
  },
});

export default TaskItem;
