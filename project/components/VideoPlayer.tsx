import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Video, ResizeMode } from 'expo-av';
import { Play, Pause, RotateCcw, Volume2, VolumeX } from 'lucide-react-native';
import { Colors } from '@/constants/Colors';
import { Spacing, BorderRadius } from '@/constants/Spacing';

interface VideoPlayerProps {
  videoUrl: string;
  title?: string;
  onVideoEnd?: () => void;
}

const { width } = Dimensions.get('window');

export default function VideoPlayer({ videoUrl, title, onVideoEnd }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const videoRef = useRef<Video>(null);

  const togglePlayback = async () => {
    if (videoRef.current) {
      if (isPlaying) {
        await videoRef.current.pauseAsync();
      } else {
        await videoRef.current.playAsync();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const restartVideo = async () => {
    if (videoRef.current) {
      await videoRef.current.replayAsync();
      setIsPlaying(true);
    }
  };

  const toggleMute = async () => {
    if (videoRef.current) {
      await videoRef.current.setIsMutedAsync(!isMuted);
      setIsMuted(!isMuted);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.videoContainer}
        onPress={() => setShowControls(!showControls)}
        activeOpacity={1}
      >
        <Video
          ref={videoRef}
          style={styles.video}
          source={{ uri: videoUrl }}
          resizeMode={ResizeMode.COVER}
          shouldPlay={false}
          isLooping={false}
          isMuted={isMuted}
          onPlaybackStatusUpdate={(status) => {
            if ('isLoaded' in status && status.isLoaded) {
              setIsPlaying(status.isPlaying);
              if (status.didJustFinish && onVideoEnd) {
                onVideoEnd();
              }
            }
          }}
        />
        
        {showControls && (
          <View style={styles.controlsOverlay}>
            <View style={styles.centerControls}>
              <TouchableOpacity style={styles.playButton} onPress={togglePlayback}>
                {isPlaying ? (
                  <Pause size={32} color={Colors.background} strokeWidth={2} />
                ) : (
                  <Play size={32} color={Colors.background} strokeWidth={2} />
                )}
              </TouchableOpacity>
            </View>
            
            <View style={styles.bottomControls}>
              <TouchableOpacity style={styles.controlButton} onPress={restartVideo}>
                <RotateCcw size={20} color={Colors.background} strokeWidth={2} />
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.controlButton} onPress={toggleMute}>
                {isMuted ? (
                  <VolumeX size={20} color={Colors.background} strokeWidth={2} />
                ) : (
                  <Volume2 size={20} color={Colors.background} strokeWidth={2} />
                )}
              </TouchableOpacity>
            </View>
          </View>
        )}
      </TouchableOpacity>
      
      {title && (
        <Text style={styles.title}>{title}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.md,
  },
  videoContainer: {
    position: 'relative',
    height: 220,
    backgroundColor: Colors.text,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
  },
  video: {
    width: '100%',
    height: '100%',
  },
  controlsOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'space-between',
  },
  centerControls: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playButton: {
    width: 64,
    height: 64,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.md,
  },
  controlButton: {
    width: 40,
    height: 40,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 16,
    fontFamily: 'Inter-Medium',
    color: Colors.text,
    marginTop: Spacing.sm,
    paddingHorizontal: Spacing.xs,
  },
});