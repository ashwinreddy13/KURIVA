import React, { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/common/Button';
import { RADII, SPACING } from '@/constants/theme';
import { usePrototype } from '@/context/PrototypeContext';
import { REPORT_REASONS } from '@/data/mockPrototype';
import { useTheme } from '@/hooks/useTheme';

interface ReportModalProps {
  visible: boolean;
  targetId: string | null;
  onClose: () => void;
}

export function ReportModal({ visible, targetId, onClose }: ReportModalProps) {
  const { colors } = useTheme();
  const { submitReport } = usePrototype();
  const [selectedReason, setSelectedReason] = useState<string>(REPORT_REASONS[0] ?? 'Other');
  const [refCode, setRefCode] = useState<string | null>(null);

  const handleClose = () => {
    setRefCode(null);
    onClose();
  };

  const handleSubmit = () => {
    if (!targetId) return;
    const code = submitReport(targetId, selectedReason);
    setRefCode(code);
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={handleClose}>
      <Pressable style={styles.scrim} onPress={handleClose}>
        <Pressable
          style={[
            styles.sheet,
            { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
          ]}
          onPress={(e) => e.stopPropagation()}
        >
          {refCode ? (
            <View style={styles.confirmed}>
              <Text style={[styles.badge, { color: colors.textSuccess }]}>REPORT RECEIVED</Text>
              <Text style={[styles.title, { color: colors.textPrimary }]}>
                Thank you for keeping KURIVA trustworthy
              </Text>
              <Text style={[styles.body, { color: colors.textSecondary }]}>
                Reference {refCode} · Reason: {selectedReason}
              </Text>
              <Button label="Back to listing" onPress={handleClose} />
            </View>
          ) : (
            <View style={styles.form}>
              <View style={styles.header}>
                <Text style={[styles.title, { color: colors.textPrimary }]}>Report listing</Text>
                <Pressable onPress={handleClose}>
                  <Text style={[styles.cancel, { color: colors.textSecondary }]}>Cancel</Text>
                </Pressable>
              </View>
              {REPORT_REASONS.map((reason) => {
                const active = selectedReason === reason;
                return (
                  <Pressable
                    key={reason}
                    onPress={() => setSelectedReason(reason)}
                    style={[
                      styles.reasonRow,
                      {
                        backgroundColor: active ? colors.bgCoralSoft : colors.bgCanvas,
                        borderColor: active ? colors.brandCoral : colors.borderSubtle,
                      },
                    ]}
                  >
                    <Text style={[styles.reasonText, { color: colors.textPrimary }]}>{reason}</Text>
                  </Pressable>
                );
              })}
              <Button label="Submit report" onPress={handleSubmit} />
            </View>
          )}
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  scrim: {
    flex: 1,
    backgroundColor: 'rgba(13, 11, 29, 0.55)',
    justifyContent: 'flex-end',
  },
  sheet: {
    borderTopLeftRadius: RADII.lg,
    borderTopRightRadius: RADII.lg,
    borderTopWidth: 1,
    padding: SPACING.md,
  },
  form: {
    gap: SPACING.sm,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
  },
  cancel: {
    fontSize: 14,
    fontWeight: '600',
  },
  reasonRow: {
    padding: SPACING.sm + 4,
    borderRadius: RADII.md,
    borderWidth: 1,
  },
  reasonText: {
    fontSize: 14,
    fontWeight: '500',
  },
  confirmed: {
    gap: SPACING.sm + 4,
    paddingVertical: SPACING.sm,
  },
  badge: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  body: {
    fontSize: 14,
    lineHeight: 20,
  },
});
