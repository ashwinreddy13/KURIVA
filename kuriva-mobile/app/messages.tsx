import React, { useMemo, useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type ScrollViewInstance,
} from 'react-native';

import { Button } from '@/components/common/Button';
import { RADII, SPACING } from '@/constants/theme';
import { usePrototype } from '@/context/PrototypeContext';
import { useTheme } from '@/hooks/useTheme';

export default function MessagesScreen() {
  const { colors } = useTheme();
  const { messages, getAuthor, markThreadRead, sendMessage } = usePrototype();
  const [activeThreadId, setActiveThreadId] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const [search, setSearch] = useState('');
  const threadScrollRef = useRef<ScrollViewInstance>(null);

  const activeThread = messages.find((thread) => thread.id === activeThreadId) ?? null;

  const filteredThreads = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return messages;
    return messages.filter((thread) => {
      const participant = getAuthor(thread.participantId);
      return [
        participant?.displayName,
        participant?.username,
        participant?.roleLabel,
        participant?.accountType,
        thread.lastMessage,
      ]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(query));
    });
  }, [messages, search, getAuthor]);

  if (activeThread) {
    const participant = getAuthor(activeThread.participantId);

    const handleSend = () => {
      const trimmed = draft.trim();
      if (!trimmed) return;
      sendMessage(activeThread.id, trimmed);
      setDraft('');
    };

    return (
      <KeyboardAvoidingView
        style={[styles.screen, { backgroundColor: colors.bgCanvas }]}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View
          style={[
            styles.threadHeader,
            { backgroundColor: colors.bgSurface, borderBottomColor: colors.borderSubtle },
          ]}
        >
          <Pressable
            onPress={() => {
              setActiveThreadId(null);
              setDraft('');
            }}
            accessibilityRole="button"
            accessibilityLabel="Back to inbox"
            style={styles.backBtn}
          >
            <Text style={[styles.backLink, { color: colors.textIndigo }]}>← Inbox</Text>
          </Pressable>
          <View style={styles.threadIdentity}>
            <View
              style={[
                styles.avatarSmall,
                { backgroundColor: participant?.avatarBg ?? colors.brandIndigo },
              ]}
            >
              <Text style={styles.avatarText}>{participant?.avatarInitials ?? 'KV'}</Text>
            </View>
            <View style={styles.threadIdentityText}>
              <Text
                style={[styles.threadTitle, { color: colors.textPrimary }]}
                numberOfLines={1}
              >
                {participant?.displayName ?? 'Creator'}
              </Text>
              <Text
                style={[styles.threadSub, { color: colors.textTertiary }]}
                numberOfLines={1}
              >
                @{participant?.username ?? 'creator'} ·{' '}
                {participant?.accountType ?? 'Creator'}
              </Text>
            </View>
          </View>
        </View>

        <ScrollView
          ref={threadScrollRef}
          contentContainerStyle={styles.chatContent}
          keyboardShouldPersistTaps="handled"
          onContentSizeChange={() => threadScrollRef.current?.scrollToEnd({ animated: true })}
        >
          <View
            style={[
              styles.demoNotice,
              { backgroundColor: colors.bgIndigoSoft, borderColor: colors.borderSubtle },
            ]}
          >
            <Text style={[styles.demoNoticeText, { color: colors.textIndigo }]}>
              Simulated conversation · messages are stored locally on this device only
            </Text>
          </View>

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
                <Text
                  style={[styles.bubbleText, { color: isMe ? '#FFFFFF' : colors.textPrimary }]}
                >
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
            placeholder="Write a message..."
            placeholderTextColor={colors.textTertiary}
            multiline
            accessibilityLabel="Message input"
            style={[
              styles.input,
              {
                backgroundColor: colors.bgMuted,
                borderColor: colors.borderSubtle,
                color: colors.textPrimary,
              },
            ]}
          />
          <Button label="Send" onPress={handleSend} disabled={!draft.trim()} />
        </View>
      </KeyboardAvoidingView>
    );
  }

  const unreadCount = messages.filter((thread) => thread.unread).length;
  const hasQuery = search.trim().length > 0;

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: colors.bgCanvas }]}
      contentContainerStyle={styles.inboxContent}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.inboxIntro}>
        <Text style={[styles.inboxTitle, { color: colors.textPrimary }]}>Inbox</Text>
        <Text style={[styles.inboxHint, { color: colors.textSecondary }]}>
          {unreadCount > 0
            ? `${unreadCount} unread conversation${unreadCount === 1 ? '' : 's'} · simulated locally`
            : 'Simulated conversations with creators, partners and local businesses'}
        </Text>
      </View>

      <View
        style={[
          styles.searchBar,
          { backgroundColor: colors.bgSurface, borderColor: colors.borderStrong },
        ]}
      >
        <Text style={[styles.searchIcon, { color: colors.textTertiary }]}>⌕</Text>
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Search conversations..."
          placeholderTextColor={colors.textTertiary}
          autoCapitalize="none"
          autoCorrect={false}
          accessibilityLabel="Search conversations"
          style={[styles.searchInput, { color: colors.textPrimary }]}
        />
        {search.length > 0 ? (
          <Pressable
            onPress={() => setSearch('')}
            accessibilityRole="button"
            accessibilityLabel="Clear search"
            style={[styles.clearBtn, { backgroundColor: colors.bgMuted }]}
          >
            <Text style={[styles.clearText, { color: colors.textSecondary }]}>✕</Text>
          </Pressable>
        ) : null}
      </View>

      {hasQuery ? (
        <Text style={[styles.resultCount, { color: colors.textTertiary }]}>
          {filteredThreads.length}{' '}
          {filteredThreads.length === 1 ? 'conversation' : 'conversations'} found
        </Text>
      ) : null}

      {filteredThreads.length === 0 ? (
        <View
          style={[
            styles.emptyCard,
            { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
          ]}
        >
          <Text style={[styles.emptyTitle, { color: colors.textPrimary }]}>
            No conversations match
          </Text>
          <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
            Try a different name, username or keyword.
          </Text>
          <Pressable
            onPress={() => setSearch('')}
            accessibilityRole="button"
            style={[styles.clearSearchBtn, { backgroundColor: colors.bgIndigoSoft }]}
          >
            <Text style={[styles.clearSearchText, { color: colors.textIndigo }]}>
              Clear search
            </Text>
          </Pressable>
        </View>
      ) : (
        filteredThreads.map((thread) => {
          const participant = getAuthor(thread.participantId);
          return (
            <Pressable
              key={thread.id}
              onPress={() => {
                markThreadRead(thread.id);
                setActiveThreadId(thread.id);
                setDraft('');
              }}
              accessibilityRole="button"
              accessibilityLabel={`Open conversation with ${participant?.displayName ?? 'creator'}`}
              style={[
                styles.threadCard,
                {
                  backgroundColor: colors.bgSurface,
                  borderColor: colors.borderSubtle,
                },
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
                  <Text
                    style={[styles.name, { color: colors.textPrimary }]}
                    numberOfLines={1}
                  >
                    {participant?.displayName ?? 'Creator'}
                  </Text>
                  <Text style={[styles.time, { color: colors.textTertiary }]}>
                    {thread.timeAgo}
                  </Text>
                </View>
                <Text
                  style={[styles.participantMeta, { color: colors.textTertiary }]}
                  numberOfLines={1}
                >
                  @{participant?.username ?? 'creator'} · {participant?.accountType ?? 'Creator'}
                </Text>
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
        })
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  inboxContent: { padding: SPACING.md, gap: SPACING.sm + 2, paddingBottom: SPACING.xxl },
  inboxIntro: { gap: 2 },
  inboxTitle: { fontSize: 20, fontWeight: '700' },
  inboxHint: { fontSize: 12, lineHeight: 17 },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    borderWidth: 1,
    borderRadius: RADII.md,
    paddingHorizontal: SPACING.sm + 4,
  },
  searchIcon: { fontSize: 18, fontWeight: '700' },
  searchInput: {
    flex: 1,
    minWidth: 0,
    paddingVertical: SPACING.sm + 3,
    fontSize: 14,
  },
  clearBtn: {
    width: 22,
    height: 22,
    borderRadius: RADII.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearText: { fontSize: 10, fontWeight: '700' },
  resultCount: { fontSize: 11, fontWeight: '600' },
  threadCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm + 4,
    padding: SPACING.md,
    borderRadius: RADII.lg,
    borderWidth: 1,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: RADII.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarSmall: {
    width: 36,
    height: 36,
    borderRadius: RADII.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },
  threadBody: { flex: 1, minWidth: 0, gap: 2 },
  threadTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  name: { fontSize: 15, fontWeight: '700', flex: 1 },
  time: { fontSize: 11 },
  participantMeta: { fontSize: 11 },
  preview: { fontSize: 13, marginTop: 1 },
  unreadDot: { width: 9, height: 9, borderRadius: RADII.pill },
  emptyCard: {
    borderWidth: 1,
    borderRadius: RADII.lg,
    padding: SPACING.lg,
    alignItems: 'center',
    gap: SPACING.sm,
  },
  emptyTitle: { fontSize: 15, fontWeight: '700' },
  emptyText: { fontSize: 12, textAlign: 'center' },
  clearSearchBtn: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: RADII.pill,
  },
  clearSearchText: { fontSize: 12, fontWeight: '700' },
  threadHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 2,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  backBtn: { paddingVertical: SPACING.xs, paddingRight: SPACING.xs },
  backLink: { fontSize: 13, fontWeight: '700' },
  threadIdentity: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    minWidth: 0,
  },
  threadIdentityText: { flex: 1, minWidth: 0 },
  threadTitle: { fontSize: 15, fontWeight: '700' },
  threadSub: { fontSize: 11 },
  chatContent: {
    padding: SPACING.md,
    gap: SPACING.sm,
    flexGrow: 1,
    justifyContent: 'flex-end',
  },
  demoNotice: {
    borderWidth: 1,
    borderRadius: RADII.md,
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: SPACING.sm,
    marginBottom: SPACING.xs,
  },
  demoNoticeText: { fontSize: 11, fontWeight: '600', textAlign: 'center', lineHeight: 16 },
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
    alignItems: 'flex-end',
    gap: SPACING.sm,
    padding: SPACING.sm + 4,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  input: {
    flex: 1,
    minWidth: 0,
    maxHeight: 110,
    borderWidth: 1,
    borderRadius: RADII.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 2,
    fontSize: 14,
  },
});
