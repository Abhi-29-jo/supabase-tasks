import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Button, FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import TaskItem, { Task } from '../../components/Task/TaskItem';
import { useAuth } from '../../context/AuthContext';
import { supabase } from '../../lib/supabase';


export default function TasksScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState('');
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetchTasks = async () => {
      if (!user) return;
      setLoading(true);
      const { data, error } = await supabase
        .from('tasks')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        Alert.alert('Error', 'Failed to fetch tasks.');
      } else {
        setTasks(data || []);
      }
      setLoading(false);
    };

    fetchTasks();
  }, [user]);
  const addTask = async () => {
    if (newTask.trim().length <= 3) {
      Alert.alert('Validation Error', 'Task must be longer than 3 characters.');
      return;
    }
    
    const taskTitleToAdd = newTask.trim();
    setNewTask('');
    const { error } = await supabase.from('tasks').insert({ task_title: taskTitleToAdd });

    if (error) {
      Alert.alert('Error', 'Failed to add task. Please try again.');
    } else {
      const { data } = await supabase.from('tasks').select('*').order('created_at', { ascending: false });
      if (data) setTasks(data);
    }
  };

  const toggleTask = async (id: string, is_completed: boolean) => {
    const previousTasks = tasks;
    
    setTasks(currentTasks =>
      currentTasks.map(task =>
        task.id === id ? { ...task, is_completed: !is_completed } : task
      )
    );

    const { error } = await supabase
      .from('tasks')
      .update({ is_completed: !is_completed })
      .eq('id', id);

    if (error) {
      Alert.alert('Error', 'Failed to update task.');
      setTasks(previousTasks);
    }
  };

  const deleteTask = async (id: string) => {
    const previousTasks = tasks;
    
    setTasks(currentTasks => currentTasks.filter(task => task.id !== id));

    const { error } = await supabase.from('tasks').delete().eq('id', id);

    if (error) {
      Alert.alert('Error', 'Failed to delete task.');
      setTasks(previousTasks);
    }
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Add a new task..."
          value={newTask}
          onChangeText={setNewTask}
        />
        <Button title="Add" onPress={addTask} />
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskItem
            task={item}
            onToggle={toggleTask}
            onDelete={deleteTask}
          />
        )}
        ListEmptyComponent={<Text style={styles.emptyText}>No tasks yet. Add one!</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: '#f5f5f5' },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  inputContainer: { flexDirection: 'row', marginBottom: 15 },
  input: { flex: 1, borderWidth: 1, borderColor: '#ccc', padding: 10, borderRadius: 5, marginRight: 10, backgroundColor: '#fff' },
  emptyText: { textAlign: 'center', marginTop: 30, color: '#888', fontSize: 16 },
});