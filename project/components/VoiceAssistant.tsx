import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Mic, MicOff, Volume2, VolumeX } from 'lucide-react-native';
import { Colors } from '@/constants/Colors';
import { Spacing, BorderRadius } from '@/constants/Spacing';

interface VoiceAssistantProps {
  isActive: boolean;
  onToggle: () => void;
  currentStep?: string;
}

export default function VoiceAssistant({ isActive, onToggle, currentStep }: VoiceAssistantProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);

  const speakInstruction = () => {
    if (currentStep) {
      // This would integrate with expo-speech for text-to-speech
      setIsSpeaking(true);
      setTimeout(() => setIsSpeaking(false), 3000); // Mock speaking duration
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.voiceButton, isActive && styles.voiceButtonActive]}
        onPress={onToggle}
      >
        {isActive ? (
          <Mic size={24} color={isActive ? Colors.background : Colors.primary} strokeWidth={2} />
        ) : (
          <MicOff size={24} color={Colors.textSecondary} strokeWidth={2} />
        )}
      </TouchableOpacity>
      
      {isActive && (
        <TouchableOpacity
          style={[styles.speakButton, isSpeaking && styles.speakButtonActive]}
          onPress={speakInstruction}
        >
          {isSpeaking ? (
            <Volume2 size={20} color={Colors.background} strokeWidth={2} />
          ) : (
            <VolumeX size={20} color={Colors.background} strokeWidth={2} />
          )}
        </TouchableOpacity>
      )}
      
      {isActive && (
        <Text style={styles.statusText}>
          {isSpeaking ? 'Speaking...' : 'Voice assistant active'}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: Spacing.md,
  },
  voiceButton: {
    width: 56,
    height: 56,
    backgroundColor: Colors.surface,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.border,
    marginBottom: Spacing.sm,
  },
  voiceButtonActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  speakButton: {
    width: 40,
    height: 40,
    backgroundColor: Colors.secondary,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xs,
  },
  speakButtonActive: {
    backgroundColor: Colors.success,
  },
  statusText: {
    fontSize: 12,
    fontFamily: 'Inter-Medium',
    color: Colors.textSecondary,
  },
});