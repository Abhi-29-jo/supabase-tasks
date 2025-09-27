import React, { useEffect, useState, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  StyleSheet,
  Alert,
  TouchableOpacity,
  ActivityIndicator,
  Keyboard,
} from 'react-native';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';

export type Task = {
  id: string;
  user_id: string;
  task_title: string;
  is_completed: boolean;
  created_at: string;
};

export default function TaskScreen() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [loading, setLoading] = useState(true);
  const [isMarkingAll, setIsMarkingAll] = useState(false); 
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (user) {
      fetchTasks();
    }
  }, [user]);

  const fetchTasks = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      Alert.alert('Error', 'Could not fetch tasks.');
    } else {
      setTasks(data || []);
    }
    setLoading(false);
  };

  const addTask = async () => {
    if (!newTaskTitle.trim() || !user) return;
    Keyboard.dismiss();

    const tempId = `temp-${Date.now()}`;
    const optimisticTask: Task = {
      id: tempId,
      user_id: user.id,
      task_title: newTaskTitle.trim(),
      is_completed: false,
      created_at: new Date().toISOString(),
    };
    const prevTasks = tasks;
    setTasks(currentTasks => [optimisticTask, ...currentTasks]);
    setNewTaskTitle('');

    const { data, error } = await supabase
      .from('tasks')
      .insert({ task_title: optimisticTask.task_title, user_id: user.id })
      .select()
      .single();
    
    if (error || !data) {
      Alert.alert('Error', 'Failed to add task.');
      setTasks(prevTasks);
      setTasks(currentTasks => currentTasks.map(t => (t.id === tempId ? data : t)));
    }
  };

  const toggleTaskCompletion = async (task: Task) => {
    const prevTasks = tasks;
    setTasks(currentTasks =>
      currentTasks.map(t => (t.id === task.id ? { ...t, is_completed: !t.is_completed } : t))
    );

    const { error } = await supabase
      .from('tasks')
      .update({ is_completed: !task.is_completed })
      .eq('id', task.id);

    if (error) {
      Alert.alert('Error', 'Failed to update task.');
      setTasks(prevTasks);
    }
  };

  const deleteTask = async (taskId: string) => {
    const prevTasks = tasks;
    setTasks(currentTasks => currentTasks.filter(t => t.id !== taskId));

    const { error } = await supabase.from('tasks').delete().eq('id', taskId);

    if (error) {
      Alert.alert('Error', 'Failed to delete task.');
      setTasks(prevTasks);
    }
  };

  const markAllCompleted = async () => {
    setIsMarkingAll(true);
    const prevTasks = tasks;
    setTasks(currentTasks => currentTasks.map(t => ({ ...t, is_completed: true })));

    const { error } = await supabase.rpc('mark_all_completed');

    if (error) {
      Alert.alert('Error', 'Could not mark all as completed.');
      setTasks(prevTasks);
    }
    setIsMarkingAll(false);
  };

  const filteredTasks = useMemo(() => {
    return tasks.filter(task =>
      task.task_title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [tasks, searchQuery]);

  const renderItem = ({ item }: { item: Task }) => (
    <View style={styles.taskItem}>
      <TouchableOpacity
        style={styles.taskTitleContainer}
        onPress={() => toggleTaskCompletion(item)}
      >
        <Text style={[styles.taskTitle, item.is_completed && styles.completedTask]}>
          {item.task_title}
        </Text>
      </TouchableOpacity>
      <View style={styles.buttonsContainer}>
        <TouchableOpacity onPress={() => deleteTask(item.id)} style={styles.deleteButton}>
          <Text style={{ color: 'red' }}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.container}>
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
          value={newTaskTitle}
          onChangeText={setNewTaskTitle}
        />
        <Button title="Add" onPress={addTask} />
      </View>

      <View style={styles.controlsContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search tasks..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        <Button
          title={isMarkingAll ? 'Processing...' : 'Mark All Completed'}
          onPress={markAllCompleted}
          disabled={isMarkingAll}
        />
      </View>

      <FlatList
        data={filteredTasks}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        ListEmptyComponent={<Text style={{ textAlign: 'center', marginTop: 20 }}>No tasks found.</Text>}
      />

      <View style={styles.footer}>
        <Button color="gray" title="Sign Out" onPress={() => supabase.auth.signOut()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: '#fff',
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  input: {
    flex: 1,
    borderColor: '#ccc',
    borderWidth: 1,
    padding: 10,
    marginRight: 10,
    borderRadius: 5,
  },
  controlsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  searchInput: {
    flex: 1,
    borderColor: '#ccc',
    borderWidth: 1,
    padding: 10,
    marginRight: 10,
    borderRadius: 5,
  },
  taskItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  taskTitleContainer: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 16,
  },
  completedTask: {
    textDecorationLine: 'line-through',
    color: 'gray',
  },
  buttonsContainer: {
    flexDirection: 'row',
  },
  deleteButton: {
    marginLeft: 10,
    padding: 5,
  },
  footer: {
    marginTop: 20,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#ccc',
  },
});
