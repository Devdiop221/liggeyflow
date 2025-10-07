import React, { useEffect } from 'react';
import { View, ScrollView, RefreshControl, Pressable, SafeAreaView, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { Text, Icon } from '../../components';
import { useAuth } from '../../hooks/useAuth';
import { useFocusSession } from '../../hooks/useFocusSession';

const StyledView = (View);
const StyledScrollView = (ScrollView);
const StyledPressable = (Pressable);
const StyledSafeAreaView = (SafeAreaView);

export function HomeScreen() {
  const navigation = useNavigation();
  const { displayName } = useAuth();
  const {
    dailyGoal,
    completedToday,
    remainingSessions,
    isGoalReached,
    todaySessions,
    loadUserSessions,
  } = useFocusSession();

  const [refreshing, setRefreshing] = React.useState(false);

  useEffect(() => {
    loadUserSessions();
  }, [loadUserSessions]);

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    try {
      await loadUserSessions();
    } finally {
      setRefreshing(false);
    }
  }, [loadUserSessions]);

  // Mock data for tasks
  const todayTasks = [
    {
      id: 1,
      time: '10:00 - 11:00 AM',
      title: 'Project Proposal Review',
      description: 'Review and provide feedback.',
      avatar: '👤',
      type: 'active'
    },
    {
      id: 2,
      time: '11:00 AM - 12:00 PM',
      title: 'Team Meeting',
      description: 'Discuss project progress.',
      avatars: ['👤', '👥'],
      type: 'active'
    },
    {
      id: 3,
      time: '12:00 PM - 1:00 PM',
      title: 'Lunch Break',
      description: 'Recharge for the afternoon.',
      type: 'break'
    }
  ];

  const StatCard = ({
    title,
    value,
    subtitle,
    colors
  }: {
    title: string;
    value: string | number;
    subtitle?: string;
    colors: string[];
  }) => (
    <StyledView style={{ flex: 1, marginRight: 12 }}>
      <LinearGradient
        colors={colors as [string, string, ...string[]]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          borderRadius: 16,
          padding: 20,
          minHeight: 100,
        }}
      >
        <Text style={{
          fontFamily: 'Inter-Regular',
          fontSize: 14,
          color: 'rgba(255, 255, 255, 0.8)',
          marginBottom: 8,
        }}>
          {title}
        </Text>
        <Text style={{
          fontFamily: 'Inter-Bold',
          fontSize: 32,
          fontWeight: '700',
          color: '#ffffff',
          marginBottom: 4,
        }}>
          {value}
        </Text>
        {subtitle && (
          <Text style={{
            fontFamily: 'Inter-Regular',
            fontSize: 12,
            color: 'rgba(255, 255, 255, 0.7)',
          }}>
            {subtitle}
          </Text>
        )}
      </LinearGradient>
    </StyledView>
  );

  const TaskCard = ({
    task
  }: {
    task: typeof todayTasks[0]
  }) => (
    <StyledPressable
      onPress={() => navigation.navigate('SessionSetup', { type: 'focus' })}
      style={{
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
      }}
    >
      <StyledView style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <StyledView style={{ flex: 1 }}>
          <Text style={{
            fontFamily: 'Inter-Medium',
            fontSize: 12,
            color: '#8b5cf6',
            marginBottom: 4,
          }}>
            {task.time}
          </Text>
          <Text style={{
            fontFamily: 'Inter-SemiBold',
            fontSize: 16,
            fontWeight: '600',
            color: '#ffffff',
            marginBottom: 4,
          }}>
            {task.title}
          </Text>
          <Text style={{
            fontFamily: 'Inter-Regular',
            fontSize: 14,
            color: 'rgba(255, 255, 255, 0.7)',
            marginBottom: 12,
          }}>
            {task.description}
          </Text>

          {/* Avatar */}
          <StyledView style={{ flexDirection: 'row', alignItems: 'center' }}>
            <StyledView style={{
              width: 24,
              height: 24,
              borderRadius: 12,
              backgroundColor: 'rgba(139, 92, 246, 0.3)',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: 8,
            }}>
              <Text style={{ fontSize: 12 }}>{task.avatar || '👤'}</Text>
            </StyledView>
            {task.avatars && task.avatars.length > 1 && (
              <StyledView style={{
                width: 24,
                height: 24,
                borderRadius: 12,
                backgroundColor: 'rgba(139, 92, 246, 0.3)',
                alignItems: 'center',
                justifyContent: 'center',
                marginLeft: -8,
              }}>
                <Text style={{ fontSize: 12 }}>👥</Text>
              </StyledView>
            )}
          </StyledView>
        </StyledView>

        <StyledPressable style={{
          width: 40,
          height: 40,
          borderRadius: 20,
          backgroundColor: task.type === 'break' ? 'rgba(245, 158, 11, 0.2)' : '#8b5cf6',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <Icon
            name={task.type === 'break' ? 'coffee' : 'play'}
            size="md"
            color="#ffffff"
          />
        </StyledPressable>
      </StyledView>
    </StyledPressable>
  );

  return (
    <StyledSafeAreaView style={{ flex: 1, backgroundColor: '#1e1b2e' }}>
      <StyledScrollView
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {/* Header */}
        <StyledView style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: 24,
          paddingTop: 20,
          paddingBottom: 32,
        }}>
          <StyledView style={{ flexDirection: 'row', alignItems: 'center' }}>
            {/* Avatar */}
            <StyledView style={{
              width: 48,
              height: 48,
              borderRadius: 24,
              backgroundColor: 'rgba(139, 92, 246, 0.3)',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: 12,
            }}>
              <Text style={{ fontSize: 20 }}>👤</Text>
            </StyledView>

            <StyledView>
              <Text style={{
                fontFamily: 'Inter-SemiBold',
                fontSize: 18,
                fontWeight: '600',
                color: '#ffffff',
              }}>
                Hi, {displayName || 'Sarah'}
              </Text>
              <Text style={{
                fontFamily: 'Inter-Regular',
                fontSize: 14,
                color: 'rgba(255, 255, 255, 0.7)',
              }}>
                Welcome back!
              </Text>
            </StyledView>
          </StyledView>

          <StyledView style={{ flexDirection: 'row', alignItems: 'center' }}>
            <StyledPressable style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: 'rgba(139, 92, 246, 0.2)',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: 12,
            }}>
              <Icon name="bell" size="md" color="#8b5cf6" />
            </StyledPressable>

            <StyledPressable
              onPress={() => navigation.navigate('Settings')}
              style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                backgroundColor: 'rgba(139, 92, 246, 0.2)',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon name="settings" size="md" color="#8b5cf6" />
            </StyledPressable>
          </StyledView>
        </StyledView>

        {/* Start Today's Tasks */}
        <StyledView style={{ paddingHorizontal: 24, marginBottom: 32 }}>
          <Text style={{
            fontFamily: 'Inter-Bold',
            fontSize: 28,
            fontWeight: '700',
            color: '#ffffff',
            marginBottom: 24,
          }}>
            Start today's tasks
          </Text>

          {/* Stats Grid */}
          <StyledView style={{ flexDirection: 'row', marginBottom: 16 }}>
            <StatCard
              title="Completed sessions"
              value={completedToday}
              colors={['rgba(255, 255, 255, 0.1)', 'rgba(255, 255, 255, 0.05)']}
            />
            <StatCard
              title="Goals setup"
              value={dailyGoal}
              colors={['#8b5cf6', '#a855f7']}
            />
          </StyledView>

          <StyledView style={{ flexDirection: 'row' }}>
            <StatCard
              title="On Hold tasks"
              value={remainingSessions}
              colors={['rgba(255, 255, 255, 0.1)', 'rgba(255, 255, 255, 0.05)']}
            />
            <StatCard
              title="Past Due tasks"
              value="0"
              colors={['rgba(255, 255, 255, 0.1)', 'rgba(255, 255, 255, 0.05)']}
            />
          </StyledView>
        </StyledView>

        {/* Today's Tasks */}
        <StyledView style={{ paddingHorizontal: 24 }}>
          <Text style={{
            fontFamily: 'Inter-Bold',
            fontSize: 20,
            fontWeight: '700',
            color: '#ffffff',
            marginBottom: 16,
          }}>
            Today's tasks
          </Text>

          {todayTasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </StyledView>

        <StyledView style={{ height: 100 }} />
      </StyledScrollView>
    </StyledSafeAreaView>
  );
}

export default HomeScreen;