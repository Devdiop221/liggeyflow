import React, { useState, useEffect } from 'react';
import { View, ScrollView, RefreshControl } from 'react-native';
import { Text, Button, Card, Icon } from '~/components';
import { useFocusSession } from '~/hooks/useFocusSession';
import { useUserStore } from '~/stores/userStore';
import { formatDuration, formatDate } from '~/utils/helpers';

const StyledView = (View);
const StyledScrollView = (ScrollView);

type StatsPeriod = 'today' | 'week' | 'month';

export function StatsScreen() {
  const { todaySessions, completedToday, dailyGoal } = useFocusSession();
  const { stats } = useUserStore();
  const [selectedPeriod, setSelectedPeriod] = useState<StatsPeriod>('today');
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    // Reload stats data
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  // Calculate today's stats
  const todayFocusSessions = todaySessions.filter(s => s.type === 'focus' && s.completed);
  const totalFocusTime = todayFocusSessions.reduce((acc, session) =>
    acc + (session.actualDuration || session.duration), 0
  );

  const averageSessionLength = todayFocusSessions.length > 0
    ? Math.floor(totalFocusTime / todayFocusSessions.length / 60)
    : 0;

  const completionRate = todaySessions.length > 0
    ? Math.round((todayFocusSessions.length / todaySessions.length) * 100)
    : 0;

  const StatCard = ({
                      title,
                      value,
                      unit,
                      icon,
                      color = 'text-liggey-500',
                      change
                    }: {
    title: string;
    value: string | number;
    unit: string;
    icon: string;
    color?: string;
    change?: string;
  }) => (
    <Card variant="elevated" className="p-4 flex-1">
      <StyledView className="flex-row items-start justify-between mb-2">
        <StyledView className="flex-1">
          <Text variant="caption" color="secondary" className="mb-1">
            {title}
          </Text>
          <Text variant="h3" weight="bold" className={color}>
            {value}
          </Text>
          <Text variant="caption" color="secondary">
            {unit}
          </Text>
        </StyledView>
        <Text className="text-2xl">{icon}</Text>
      </StyledView>
      {change && (
        <Text variant="caption" color="success" weight="medium">
          {change}
        </Text>
      )}
    </Card>
  );

  return (
    <StyledView className="flex-1 bg-neutral-50">
      <StyledView className="safe-area-top" />

      {/* Header */}
      <StyledView className="px-6 py-6">
        <Text variant="h2" weight="bold" className="mb-2">
          Statistiques
        </Text>
        <Text variant="body" color="secondary">
          Suis tes progrès et améliore ta productivité
        </Text>
      </StyledView>

      <StyledScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Period Selector */}
        <StyledView className="px-6 mb-6">
          <StyledView className="flex-row bg-white rounded-xl p-1">
            {[
              { key: 'today', label: "Aujourd'hui" },
              { key: 'week', label: 'Semaine' },
              { key: 'month', label: 'Mois' }
            ].map(period => (
              <Button
                key={period.key}
                variant={selectedPeriod === period.key ? 'primary' : 'ghost'}
                size="sm"
                onPress={() => setSelectedPeriod(period.key as StatsPeriod)}
                className="flex-1"
              >
                <Text
                  variant="caption"
                  weight="medium"
                  color={selectedPeriod === period.key ? 'white' : 'secondary'}
                >
                  {period.label}
                </Text>
              </Button>
            ))}
          </StyledView>
        </StyledView>

        {/* Main Stats Grid */}
        <StyledView className="px-6 mb-6">
          <StyledView className="flex-row space-x-3 mb-3">
            <StatCard
              title="Sessions Focus"
              value={completedToday}
              unit={`/ ${dailyGoal} objectif`}
              icon="🎯"
              change={completedToday >= dailyGoal ? "Objectif atteint !" : undefined}
            />
            <StatCard
              title="Temps Focus"
              value={formatDuration(Math.floor(totalFocusTime / 60))}
              unit="aujourd'hui"
              icon="⏰"
              color="text-flow-500"
            />
          </StyledView>

          <StyledView className="flex-row space-x-3">
            <StatCard
              title="Session Moyenne"
              value={averageSessionLength}
              unit="minutes"
              icon="📊"
              color="text-success-500"
            />
            <StatCard
              title="Taux Réussite"
              value={completionRate}
              unit="% terminées"
              icon="✅"
              color="text-warning-500"
            />
          </StyledView>
        </StyledView>

        {/* Achievement Section */}
        <StyledView className="px-6 mb-6">
          <Text variant="h4" weight="bold" className="mb-4">
            Accomplissements
          </Text>

          <Card variant="elevated" className="p-6">
            <StyledView className="flex-row items-center mb-4">
              <StyledView className="w-16 h-16 bg-gradient-to-br from-liggey-500 to-flow-500 rounded-2xl center mr-4">
                <Text className="text-2xl">🔥</Text>
              </StyledView>
              <StyledView className="flex-1">
                <Text variant="h4" weight="bold">
                  Série de {stats.currentStreak} jours
                </Text>
                <Text variant="caption" color="secondary">
                  Record personnel: {stats.longestStreak} jours
                </Text>
              </StyledView>
              <Text variant="h2" weight="bold" className="text-liggey-500">
                {stats.currentStreak}
              </Text>
            </StyledView>
          </Card>
        </StyledView>

      </StyledScrollView>
    </StyledView>
  );
}
