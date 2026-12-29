import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { ProductBadge } from '@/components/product/ProductBadge';
import { RADII, SPACING } from '@/constants/theme';
import { usePrototype } from '@/context/PrototypeContext';

interface StoryViewerModalProps {
  visible: boolean;
  initialAccountIndex: number;
  onClose: () => void;
}

export function StoryViewerModal({ visible, initialAccountIndex, onClose }: StoryViewerModalProps) {
  const router = useRouter();
  const { stories, markStorySeen, getProduct } = usePrototype();
  const [accountIndex, setAccountIndex] = useState(initialAccountIndex);
  const [slideIndex, setSlideIndex] = useState(0);

  const account = stories[accountIndex];
  const slide = account?.slides[slideIndex];

  useEffect(() => {
    if (visible && account) {
      markStorySeen(account.id);
    }
  }, [visible, account, markStorySeen]);

  if (!visible || !account || !slide) {
    return null;
  }

  const product = getProduct(slide.productId ?? null);

  const handleNext = () => {
    if (slideIndex + 1 < account.slides.length) {
      setSlideIndex(slideIndex + 1);
    } else if (accountIndex + 1 < stories.length) {
      setAccountIndex(accountIndex + 1);
      setSlideIndex(0);
    } else {
      onClose();
    }
  };

  const handlePrev = () => {
    if (slideIndex > 0) {
      setSlideIndex(slideIndex - 1);
    } else if (accountIndex > 0) {
      const prevAccount = stories[accountIndex - 1];
      setAccountIndex(accountIndex - 1);
      setSlideIndex(Math.max(0, (prevAccount?.slides.length ?? 1) - 1));
    }
  };

  return (
    <Modal visible={visible} animationType="fade" onRequestClose={onClose}>
      <View style={[styles.container, { backgroundColor: slide.backdropHex }]}>
        {/* Progress bars */}
        <View style={styles.progressRow}>
          {account.slides.map((s, idx) => (
            <View
              key={s.id}
              style={[
                styles.progressTrack,
                {
                  backgroundColor: idx <= slideIndex ? '#FFFFFF' : 'rgba(255, 255, 255, 0.3)',
                },
              ]}
            />
          ))}
        </View>

        {/* Story header */}
        <View style={styles.header}>
          <View style={styles.authorWrap}>
            <View style={[styles.avatar, { backgroundColor: account.avatarBg }]}>
              <Text style={styles.avatarText}>{account.initials}</Text>
            </View>
            <View>
              <Text style={styles.name}>
                {account.name} · {account.accountType}
              </Text>
              <Text style={styles.demoTag}>Demo story · {slide.category}</Text>
            </View>
          </View>

          <Pressable
            onPress={onClose}
            accessibilityRole="button"
            accessibilityLabel="Close story"
            style={styles.closeBtn}
          >
            <Text style={styles.closeText}>✕</Text>
          </Pressable>
        </View>

        {/* Center story slide + tap zones */}
        <View style={styles.stage}>
          <Pressable
            onPress={handlePrev}
            accessibilityLabel="Previous story"
            style={styles.tapZoneLeft}
          />
          <View style={styles.slideBody}>
            <Text style={styles.emoji}>{slide.emoji}</Text>
            <Text style={styles.headline}>{slide.headline}</Text>
            <Text style={styles.caption}>{slide.caption}</Text>
          </View>
          <Pressable
            onPress={handleNext}
            accessibilityLabel="Next story"
            style={styles.tapZoneRight}
          />
        </View>

        {/* Controls + optional tagged item */}
        <View style={styles.footer}>
          {product ? (
            <ProductBadge
              product={product}
              onPress={() => {
                onClose();
                router.push(`/product/${product.id}`);
              }}
            />
          ) : null}

          <View style={styles.navRow}>
            <Pressable
              onPress={handlePrev}
              disabled={accountIndex === 0 && slideIndex === 0}
              style={[
                styles.navBtn,
                accountIndex === 0 && slideIndex === 0 ? { opacity: 0.4 } : null,
              ]}
            >
              <Text style={styles.navBtnText}>‹ Previous</Text>
            </Pressable>
            <Pressable onPress={handleNext} style={styles.navBtn}>
              <Text style={styles.navBtnText}>Next ›</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: SPACING.xl + 16,
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.xl,
    justifyContent: 'space-between',
  },
  progressRow: {
    flexDirection: 'row',
    gap: 6,
  },
  progressTrack: {
    flex: 1,
    height: 3,
    borderRadius: RADII.pill,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: SPACING.sm + 4,
  },
  authorWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm + 2,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: RADII.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
  name: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  demoTag: {
    color: 'rgba(248, 248, 252, 0.78)',
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: RADII.pill,
    backgroundColor: 'rgba(0,0,0,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  stage: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  tapZoneLeft: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: '32%',
    zIndex: 2,
  },
  tapZoneRight: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: '32%',
    zIndex: 2,
  },
  slideBody: {
    alignItems: 'center',
    gap: SPACING.md,
    paddingHorizontal: SPACING.md,
  },
  emoji: { fontSize: 64 },
  headline: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 30,
  },
  caption: {
    color: 'rgba(248, 248, 252, 0.9)',
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
  },
  footer: {
    gap: SPACING.md,
  },
  navRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  navBtn: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
    paddingVertical: SPACING.sm + 4,
    borderRadius: RADII.md,
    alignItems: 'center',
  },
  navBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
});
