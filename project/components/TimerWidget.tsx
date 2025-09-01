import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Timer, Play, Pause, RotateCcw } from 'lucide-react-native';
import { Colors } from '@/constants/Colors';
import { Spacing, BorderRadius } from '@/constants/Spacing';

interface TimerWidgetProps {
  duration: number; // in minutes
  label?: string;
  onComplete?: () => void;
}

export default function TimerWidget({ duration, label, onComplete }: TimerWidgetProps) {
  const [timeLeft, setTimeLeft] = useState(duration * 60); // Convert to seconds
  const [isRunning, setIsRunning] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            setIsCompleted(true);
            onComplete?.();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft, onComplete]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleTimer = () => {
    if (isCompleted) {
      resetTimer();
    } else {
      setIsRunning(!isRunning);
    }
  };

  const resetTimer = () => {
    setTimeLeft(duration * 60);
    setIsRunning(false);
    setIsCompleted(false);
  };

  const progress = 1 - (timeLeft / (duration * 60));

  return (
    <View style={[styles.container, isCompleted && styles.containerCompleted]}>
      <View style={styles.timerContent}>
        <View style={styles.iconContainer}>
          <Timer size={20} color={isCompleted ? Colors.success : Colors.primary} strokeWidth={2} />
        </View>
        
        <View style={styles.timerInfo}>
          <Text style={styles.timerLabel}>{label || 'Cooking Timer'}</Text>
          <Text style={[styles.timerText, isCompleted && styles.timerTextCompleted]}>
            {formatTime(timeLeft)}
          </Text>
        </View>
        
        <View style={styles.controls}>
          <TouchableOpacity style={styles.controlButton} onPress={toggleTimer}>
            {isCompleted ? (
              <RotateCcw size={18} color={Colors.primary} strokeWidth={2} />
            ) : isRunning ? (
              <Pause size={18} color={Colors.primary} strokeWidth={2} />
            ) : (
              <Play size={18} color={Colors.primary} strokeWidth={2} />
            )}
          </TouchableOpacity>
          
          {!isCompleted && (
            <TouchableOpacity style={styles.controlButton} onPress={resetTimer}>
              <RotateCcw size={16} color={Colors.textSecondary} strokeWidth={2} />
            </TouchableOpacity>
          )}
        </View>
      </View>
      
      {/* Progress Bar */}
      <View style={styles.progressBar}>
        <View
          style={[
            styles.progressFill,
            {
              width: `${progress * 100}%`,
              backgroundColor: isCompleted ? Colors.success : Colors.primary,
            }
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginVertical: Spacing.sm,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  containerCompleted: {
    backgroundColor: Colors.success,
  },
  timerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  iconContainer: {
    width: 40,
    height: 40,
    backgroundColor: Colors.surface,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.sm,
  },
  timerInfo: {
    flex: 1,
  },
  timerLabel: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: Colors.text,
    marginBottom: 2,
  },
  timerText: {
    fontSize: 24,
    fontFamily: 'Inter-Bold',
    color: Colors.primary,
  },
  timerTextCompleted: {
    color: Colors.background,
  },
  controls: {
    flexDirection: 'row',
    gap: Spacing.xs,
  },
  controlButton: {
    width: 36,
    height: 36,
    backgroundColor: Colors.surface,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressBar: {
    height: 4,
    backgroundColor: Colors.surface,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
});