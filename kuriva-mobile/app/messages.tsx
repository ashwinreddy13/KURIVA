import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { Button } from '@/components/common/Button';
import { RADII, SPACING } from '@/constants/theme';
import { usePrototype } from '@/context/PrototypeContext';
import { useTheme } from '@/hooks/useTheme';

export default function MessagesScreen() {
  const { colors } = useTheme();
  const { messages, getAuthor, markThreadRead, sendMessage } = usePrototype();
  const [activeThreadId, setActiveThreadId] = useState<string | null>(null);
  const [draft, setDraft] = useState('');

  const activeThread = messages.find((m) => m.id === activeThreadId) ?? null;

  if (activeThread) {
    const participant = getAuthor(activeThread.participantId);

    const handleSend = () => {
      if (!draft.trim()) return;
      sendMessage(activeThread.id, draft);
      setDraft('');
    };

    return (
      <View style={[styles.screen, { backgroundColor: colors.bgCanvas }]}>
        <View
          style={[
            styles.threadHeader,
            { backgroundColor: colors.bgSurface, borderBottomColor: colors.borderSubtle },
          ]}
        >
          <Pressable onPress={() => setActiveThreadId(null)}>
            <Text style={[styles.backLink, { color: colors.textIndigo }]}>← Inbox</Text>
          </Pressable>
          <Text style={[styles.threadTitle, { color: colors.textPrimary }]}>
            {participant?.displayName ?? 'Creator'}
          </Text>
          <View style={{ width: 48 }} />
        </View>

        <ScrollView contentContainerStyle={styles.chatContent}>
          {activeThread.messages.map((msg) => {
            const isMe = msg.sender === 'me';
            return (
              <View
                key={msg.id}
                style={[
                  styles.bubble,
                  isMe
                    ? [styles.bubbleMe, { backgroundColor: colors.brandIndigo }]
                    : [
                        styles.bubbleThem,
                        { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
                      ],
                ]}
              >
                <Text style={[styles.bubbleText, { color: isMe ? '#FFFFFF' : colors.textPrimary }]}>
                  {msg.text}
                </Text>
                <Text
                  style={[
                    styles.bubbleTime,
                    { color: isMe ? 'rgba(255,255,255,0.75)' : colors.textTertiary },
                  ]}
                >
                  {msg.timeAgo}
                </Text>
              </View>
            );
          })}
        </ScrollView>

        <View
          style={[
            styles.composer,
            { backgroundColor: colors.bgSurface, borderTopColor: colors.borderSubtle },
          ]}
        >
          <TextInput
            value={draft}
            onChangeText={setDraft}
            placeholder="Message creator or partner..."
            placeholderTextColor={colors.textTertiary}
            style={[
              styles.input,
              {
                backgroundColor: colors.bgMuted,
                borderColor: colors.borderSubtle,
                color: colors.textPrimary,
              },
            ]}
          />
          <Button label="Send" onPress={handleSend} variant="primary" />
        </View>
      </View>
    );
  }

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: colors.bgCanvas }]}
      contentContainerStyle={styles.inboxContent}
    >
      <Text style={[styles.inboxHint, { color: colors.textSecondary }]}>
        Direct creator &amp; verified partner inquiries (Prototype 1 demo inbox)
      </Text>

      {messages.map((thread) => {
        const participant = getAuthor(thread.participantId);
        return (
          <Pressable
            key={thread.id}
            onPress={() => {
              markThreadRead(thread.id);
              setActiveThreadId(thread.id);
            }}
            style={[
              styles.threadCard,
              { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
            ]}
          >
            <View
              style={[
                styles.avatar,
                { backgroundColor: participant?.avatarBg ?? colors.brandIndigo },
              ]}
            >
              <Text style={styles.avatarText}>{participant?.avatarInitials ?? 'KV'}</Text>
            </View>
            <View style={styles.threadBody}>
              <View style={styles.threadTop}>
                <Text style={[styles.name, { color: colors.textPrimary }]}>
                  {participant?.displayName ?? 'Creator'}
                </Text>
                <Text style={[styles.time, { color: colors.textTertiary }]}>{thread.timeAgo}</Text>
              </View>
              <Text
                style={[
                  styles.preview,
                  { color: thread.unread ? colors.textPrimary : colors.textSecondary },
                ]}
                numberOfLines={1}
              >
                {thread.lastMessage}
              </Text>
            </View>
            {thread.unread ? (
              <View style={[styles.unreadDot, { backgroundColor: colors.brandCoral }]} />
            ) : null}
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  inboxContent: { padding: SPACING.md, gap: SPACING.sm + 2 },
  inboxHint: { fontSize: 12, marginBottom: SPACING.xs },
  threadCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm + 4,
    padding: SPACING.md,
    borderRadius: RADII.lg,
    borderWidth: 1,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: RADII.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },
  threadBody: { flex: 1, gap: 3 },
  threadTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  name: { fontSize: 15, fontWeight: '700' },
  time: { fontSize: 12 },
  preview: { fontSize: 13 },
  unreadDot: { width: 9, height: 9, borderRadius: RADII.pill },
  threadHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  backLink: { fontSize: 14, fontWeight: '700' },
  threadTitle: { fontSize: 16, fontWeight: '700' },
  chatContent: { padding: SPACING.md, gap: SPACING.sm },
  bubble: {
    maxWidth: '82%',
    padding: SPACING.sm + 4,
    borderRadius: RADII.lg,
    gap: 4,
  },
  bubbleMe: { alignSelf: 'flex-end' },
  bubbleThem: { alignSelf: 'flex-start', borderWidth: 1 },
  bubbleText: { fontSize: 14, lineHeight: 20 },
  bubbleTime: { fontSize: 10, alignSelf: 'flex-end' },
  composer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    padding: SPACING.sm + 4,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderRadius: RADII.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 2,
    fontSize: 14,
  },
});
